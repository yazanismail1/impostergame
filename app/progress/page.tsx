"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useStudy } from "@/lib/useStudy";
import { categoryStats, overallStats } from "@/lib/engine";
import { exportState } from "@/lib/storage";
import { CATEGORY_META, CATEGORY_ORDER, Category } from "@/lib/types";

export default function ProgressPage() {
  const { state, hydrated, reset, importJson } = useStudy();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const stats = useMemo(() => (state ? categoryStats(state) : []), [state]);
  const overall = useMemo(() => (state ? overallStats(state) : null), [state]);
  const statByCat = useMemo(() => {
    const m = new Map<Category, (typeof stats)[number]>();
    for (const s of stats) m.set(s.category, s);
    return m;
  }, [stats]);

  const last14 = useMemo(() => {
    if (!state) return [];
    const map = new Map(state.history.map((h) => [h.date, h]));
    const days: { date: string; reviewed: number; correct: number }[] = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = toKey(d);
      const h = map.get(key);
      days.push({ date: key, reviewed: h?.reviewed ?? 0, correct: h?.correct ?? 0 });
    }
    return days;
  }, [state]);

  const maxReviewed = Math.max(1, ...last14.map((d) => d.reviewed));

  function doExport() {
    if (!state) return;
    const blob = new Blob([exportState(state)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `psych-trainer-backup-${toKey(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg("Backup downloaded.");
  }

  function onImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importJson(String(reader.result));
      setMsg(ok ? "Progress restored from backup." : "That file couldn't be read.");
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  if (!hydrated || !overall || !state) {
    return (
      <>
        <Header />
        <div className="container">
          <p className="muted">Loading…</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container">
        <div className="section-title" style={{ marginTop: 8 }}>
          Your progress
        </div>

        <div className="grid stats">
          <div className="stat">
            <div className="value">{state.totalReviewed}</div>
            <div className="label">Total reviews</div>
          </div>
          <div className="stat">
            <div className="value">
              {overall.overallAccuracy === null
                ? "—"
                : `${Math.round(overall.overallAccuracy * 100)}%`}
            </div>
            <div className="label">Overall accuracy</div>
          </div>
          <div className="stat">
            <div className="value">
              {overall.seenCards}/{overall.totalCards}
            </div>
            <div className="label">Coverage</div>
          </div>
          <div className="stat">
            <div className="value">{overall.masteredCards}</div>
            <div className="label">Mastered</div>
          </div>
          <div className="stat">
            <div className="value">🔥 {overall.currentStreakDays}</div>
            <div className="label">Day streak</div>
          </div>
        </div>

        {/* Activity chart */}
        <div className="section-title">Last 14 days</div>
        <div className="panel">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 6,
              height: 120,
            }}
          >
            {last14.map((d) => {
              const h = Math.round((d.reviewed / maxReviewed) * 100);
              const acc = d.reviewed > 0 ? d.correct / d.reviewed : 0;
              return (
                <div
                  key={d.date}
                  title={`${d.date}: ${d.reviewed} reviews${
                    d.reviewed ? `, ${Math.round(acc * 100)}%` : ""
                  }`}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      height: `${Math.max(d.reviewed ? 6 : 2, h)}%`,
                      borderRadius: 6,
                      background:
                        d.reviewed === 0
                          ? "var(--surface-2)"
                          : "linear-gradient(180deg, var(--primary), var(--accent))",
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div className="muted" style={{ fontSize: "0.78rem", marginTop: 10 }}>
            Bar height = cards reviewed that day. Hover for accuracy.
          </div>
        </div>

        {/* Category breakdown */}
        <div className="section-title">Mastery by topic</div>
        <div className="panel" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {CATEGORY_ORDER.map((cat) => {
            const meta = CATEGORY_META[cat];
            const s = statByCat.get(cat);
            const mastery = s ? Math.round(s.mastery * 100) : 0;
            const accPct =
              s && s.accuracy !== null ? Math.round(s.accuracy * 100) : null;
            return (
              <div key={cat}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.9rem",
                    marginBottom: 2,
                  }}
                >
                  <span style={{ fontWeight: 600 }}>
                    <span
                      className="dot"
                      style={{ background: meta.color, marginRight: 8 }}
                    />
                    {meta.label}
                  </span>
                  <span className="muted">
                    {s ? s.seen : 0}/{s ? s.total : 0} ·{" "}
                    {accPct === null ? "new" : `${accPct}%`}
                  </span>
                </div>
                <div className="bar">
                  <span style={{ width: `${mastery}%`, background: meta.color }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Data management */}
        <div className="section-title">Your data</div>
        <div className="panel">
          <p className="muted" style={{ marginTop: 0, lineHeight: 1.6 }}>
            Everything is stored privately in this browser (localStorage) — no
            account, no server. Back it up if you want to move devices, or if
            you clear your browser data.
          </p>
          <div className="btn-row">
            <button className="btn" onClick={doExport}>
              ⬇ Export backup
            </button>
            <button className="btn" onClick={() => fileRef.current?.click()}>
              ⬆ Import backup
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                if (
                  window.confirm(
                    "Reset all progress? This clears every card's history on this device. Consider exporting a backup first."
                  )
                ) {
                  reset();
                  setMsg("Progress reset.");
                }
              }}
            >
              ⟲ Reset progress
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={onImportFile}
              style={{ display: "none" }}
            />
          </div>
          {msg && (
            <p style={{ color: "var(--accent)", marginBottom: 0, marginTop: 14 }}>{msg}</p>
          )}
        </div>

        <footer className="footer">
          <Link href="/">← Back to dashboard</Link>
        </footer>
      </main>
    </>
  );
}

function toKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
