"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { useStudy } from "@/lib/useStudy";
import { categoryStats, overallStats } from "@/lib/engine";
import { CATEGORY_META, CATEGORY_ORDER, Category } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const { state, hydrated } = useStudy();
  const [selected, setSelected] = useState<Set<Category>>(new Set());

  const stats = useMemo(
    () => (state ? categoryStats(state) : []),
    [state]
  );
  const overall = useMemo(
    () => (state ? overallStats(state) : null),
    [state]
  );
  const statByCat = useMemo(() => {
    const m = new Map<Category, (typeof stats)[number]>();
    for (const s of stats) m.set(s.category, s);
    return m;
  }, [stats]);

  // The single weakest attempted category — drives the coaching nudge.
  const weakest = useMemo(() => {
    const attempted = stats.filter((s) => s.accuracy !== null && s.seen >= 2);
    if (attempted.length === 0) return null;
    return attempted.reduce((a, b) => (a.accuracy! <= b.accuracy! ? a : b));
  }, [stats]);

  function toggle(cat: Category) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  function start(
    mode: "adaptive" | "mistakes" | "due",
    cats?: Category[],
    size = 20
  ) {
    const params = new URLSearchParams();
    params.set("mode", mode);
    params.set("size", String(size));
    const useCats = cats ?? Array.from(selected);
    if (useCats.length > 0) params.set("cats", useCats.join(","));
    router.push(`/study?${params.toString()}`);
  }

  if (!hydrated || !overall) {
    return (
      <>
        <Header />
        <div className="container">
          <p className="muted">Loading your progress…</p>
        </div>
      </>
    );
  }

  const acc = overall.overallAccuracy;
  const coachMsg = buildCoachMessage(overall, weakest);

  return (
    <>
      <Header />
      <main className="container">
        <section className="hero fade">
          <span className="eyebrow">Ibn Haldun University · MS Clinical Psychology</span>
          <h1>Train hard. Walk in ready.</h1>
          <p className="lead">
            An adaptive flashcard trainer built for your interview — HR,
            technical, and academic. Questions you miss come back until they
            stick, and the app quietly pushes harder on your weak spots.
          </p>
          <div className="btn-row">
            <button className="btn primary" onClick={() => start("adaptive")}>
              ▶ Start adaptive session
            </button>
            <button className="btn" onClick={() => start("mistakes", [], 30)}>
              ↺ Review my mistakes
            </button>
            <button className="btn ghost" onClick={() => start("adaptive", ["interview-hr", "interview-academic"], 20)}>
              🎤 Interview focus
            </button>
          </div>
        </section>

        <div className="coach fade" style={{ marginTop: 26 }}>
          <span className="ico">🧭</span>
          <span>{coachMsg}</span>
        </div>

        <div className="grid stats fade" style={{ marginTop: 22 }}>
          <div className="stat">
            <div className="value">{overall.totalCards}</div>
            <div className="label">Cards in library</div>
          </div>
          <div className="stat">
            <div className="value">{overall.seenCards}</div>
            <div className="label">Cards seen</div>
          </div>
          <div className="stat">
            <div className="value">{overall.masteredCards}</div>
            <div className="label">Mastered</div>
          </div>
          <div className="stat">
            <div className="value">
              {acc === null ? "—" : `${Math.round(acc * 100)}%`}
            </div>
            <div className="label">Overall accuracy</div>
          </div>
          <div className="stat">
            <div className="value">🔥 {overall.currentStreakDays}</div>
            <div className="label">Day streak</div>
          </div>
        </div>

        <div className="section-title">
          Topics
          <span className="muted" style={{ fontSize: "0.85rem", fontWeight: 400 }}>
            — tap to build a custom session ({selected.size} selected)
          </span>
        </div>

        {selected.size > 0 && (
          <div className="btn-row" style={{ marginBottom: 16 }}>
            <button className="btn primary" onClick={() => start("adaptive")}>
              ▶ Study {selected.size} selected topic{selected.size > 1 ? "s" : ""}
            </button>
            <button className="btn ghost small" onClick={() => setSelected(new Set())}>
              Clear selection
            </button>
          </div>
        )}

        <div className="grid cats">
          {CATEGORY_ORDER.map((cat) => {
            const meta = CATEGORY_META[cat];
            const s = statByCat.get(cat);
            const mastery = s ? Math.round(s.mastery * 100) : 0;
            const accPct =
              s && s.accuracy !== null ? Math.round(s.accuracy * 100) : null;
            const isSel = selected.has(cat);
            return (
              <div
                key={cat}
                className={`cat-tile ${isSel ? "selected" : ""}`}
                onClick={() => toggle(cat)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(cat);
                  }
                }}
              >
                <span className="check">✓</span>
                <div className="name">
                  <span className="dot" style={{ background: meta.color }} />
                  {meta.short}
                </div>
                <div className="bar">
                  <span
                    style={{
                      width: `${mastery}%`,
                      background: meta.color,
                    }}
                  />
                </div>
                <div className="meta">
                  <span>
                    {s ? s.seen : 0}/{s ? s.total : 0} seen
                  </span>
                  <span>{accPct === null ? "new" : `${accPct}% acc`}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="section-title">Quick sessions</div>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
          <QuickCard
            title="Weakest topics"
            desc="Auto-targets the areas where your accuracy is lowest."
            onClick={() => {
              const weakCats = stats
                .filter((s) => s.accuracy !== null)
                .sort((a, b) => (a.accuracy! - b.accuracy!))
                .slice(0, 3)
                .map((s) => s.category);
              start("adaptive", weakCats.length ? weakCats : undefined, 20);
            }}
          />
          <QuickCard
            title="Due for review"
            desc="Spaced-repetition: cards scheduled for today."
            onClick={() => start("due", [], 25)}
          />
          <QuickCard
            title="Rapid fire (40)"
            desc="A longer mixed session across everything."
            onClick={() => start("adaptive", [], 40)}
          />
          <QuickCard
            title="Psychopathology drill"
            desc="DSM-5-TR disorders and differentials."
            onClick={() => start("adaptive", ["psychopathology"], 24)}
          />
        </div>

        <footer className="footer">
          Made with care for your interview at Ibn Haldun University. Progress
          saves automatically on this device. · <a href="/progress">Manage data</a>
        </footer>
      </main>
    </>
  );
}

function QuickCard({
  title,
  desc,
  onClick,
}: {
  title: string;
  desc: string;
  onClick: () => void;
}) {
  return (
    <div className="panel" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontWeight: 700, fontSize: "1rem" }}>{title}</div>
      <div className="muted" style={{ fontSize: "0.88rem", lineHeight: 1.5, flex: 1 }}>
        {desc}
      </div>
      <button className="btn small" onClick={onClick}>
        Start →
      </button>
    </div>
  );
}

function buildCoachMessage(
  overall: ReturnType<typeof overallStats>,
  weakest: { category: Category; accuracy: number | null } | null
): string {
  if (overall.seenCards === 0) {
    return "Welcome! Start with an adaptive session. Grade yourself honestly — anything you miss will be re-asked automatically until it's solid. Aim for a short session every day before the interview.";
  }
  if (weakest && weakest.accuracy !== null && weakest.accuracy < 0.6) {
    const label = CATEGORY_META[weakest.category].short;
    return `Your weakest area right now is ${label} (${Math.round(
      weakest.accuracy * 100
    )}% accuracy). Today's sessions will lean into it — consider a focused ${label} drill from the topics below.`;
  }
  if (overall.dueCards > 0) {
    return `You have ${overall.dueCards} cards due for review. Clearing your due pile keeps everything fresh — start with "Due for review" below.`;
  }
  return "You're building solid coverage. Keep going with an adaptive session, and don't neglect the interview HR & academic cards — delivery matters as much as knowledge.";
}
