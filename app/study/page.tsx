"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Flashcard from "@/components/Flashcard";
import { useStudy } from "@/lib/useStudy";
import { buildQueue } from "@/lib/engine";
import { Card, Category, Grade, CATEGORY_META } from "@/lib/types";

function StudyInner() {
  const router = useRouter();
  const params = useSearchParams();
  const { state, hydrated, grade } = useStudy();

  const mode = (params.get("mode") ?? "adaptive") as
    | "adaptive"
    | "mistakes"
    | "due";
  const size = Math.max(1, Math.min(80, Number(params.get("size") ?? 20)));
  const cats = useMemo<Category[]>(() => {
    const raw = params.get("cats");
    return raw ? (raw.split(",").filter(Boolean) as Category[]) : [];
  }, [params]);

  // Build the queue once, when state is first available for this config.
  const [queue, setQueue] = useState<Card[] | null>(null);
  const [pos, setPos] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionSeen, setSessionSeen] = useState(0);
  const [requeued, setRequeued] = useState(0);
  const built = useRef(false);

  useEffect(() => {
    if (!hydrated || !state || built.current) return;
    built.current = true;
    const q = buildQueue(state, {
      categories: cats,
      size,
      dueOnly: mode === "due",
      mistakesOnly: mode === "mistakes",
    });
    setQueue(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, state]);

  function handleGrade(card: Card, g: Grade) {
    grade(card.id, g);
    setSessionSeen((n) => n + 1);
    if (g === "good" || g === "easy") setSessionCorrect((n) => n + 1);

    setQueue((prev) => {
      if (!prev) return prev;
      const next = [...prev];
      // Re-queue missed / shaky cards so they come back before the session ends.
      if (g === "again" || g === "hard") {
        // Insert a few positions ahead (or at the end if near the end).
        const insertAt = Math.min(next.length, pos + 3 + Math.floor(Math.random() * 2));
        next.splice(insertAt, 0, card);
        setRequeued((r) => r + 1);
      }
      return next;
    });
    setPos((p) => p + 1);
  }

  if (!hydrated || queue === null) {
    return (
      <>
        <Header />
        <div className="container">
          <p className="muted">Building your session…</p>
        </div>
      </>
    );
  }

  if (queue.length === 0) {
    return (
      <>
        <Header />
        <main className="container">
          <div className="panel complete fade">
            <div className="big">🗂️</div>
            <h2>Nothing to study here yet</h2>
            <p className="muted">
              {mode === "mistakes"
                ? "You have no recorded mistakes for this selection — great problem to have. Try an adaptive session instead."
                : "No cards matched this selection. Try a different topic or an adaptive session."}
            </p>
            <div className="btn-row" style={{ justifyContent: "center", marginTop: 16 }}>
              <Link href="/" className="btn primary">
                Back to dashboard
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  const done = pos >= queue.length;
  const current = queue[pos];
  const progressPct = Math.min(100, Math.round((pos / queue.length) * 100));
  const sessionAcc =
    sessionSeen > 0 ? Math.round((sessionCorrect / sessionSeen) * 100) : 0;

  if (done || !current) {
    return (
      <>
        <Header />
        <main className="container">
          <div className="panel complete fade">
            <div className="big">🎉</div>
            <h2>Session complete</h2>
            <p className="muted">
              You reviewed {sessionSeen} card{sessionSeen === 1 ? "" : "s"}
              {requeued > 0 && ` (${requeued} came back for another pass)`}.
            </p>
            <div className="ring" style={{ ["--p" as string]: sessionAcc }}>
              <span>{sessionAcc}%</span>
            </div>
            <p className="muted" style={{ maxWidth: 460, margin: "0 auto 20px" }}>
              {resultMessage(sessionAcc)}
            </p>
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <button
                className="btn primary"
                onClick={() => {
                  built.current = false;
                  setPos(0);
                  setSessionCorrect(0);
                  setSessionSeen(0);
                  setRequeued(0);
                  setQueue(null);
                  // Rebuild on next effect tick.
                  setTimeout(() => {
                    if (state) {
                      setQueue(
                        buildQueue(state, {
                          categories: cats,
                          size,
                          dueOnly: mode === "due",
                          mistakesOnly: mode === "mistakes",
                        })
                      );
                    }
                  }, 0);
                }}
              >
                ↻ Another round
              </button>
              <Link href="/" className="btn">
                Dashboard
              </Link>
              <Link href="/progress" className="btn ghost">
                See progress
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container">
        <div className="study-wrap">
          <div className="study-top">
            <button className="btn ghost small" onClick={() => router.push("/")}>
              ← Exit
            </button>
            <div className="toolbar">
              <span className="pill">
                {modeLabel(mode)}
                {cats.length === 1 && ` · ${CATEGORY_META[cats[0]].short}`}
                {cats.length > 1 && ` · ${cats.length} topics`}
              </span>
              <span className="pill">
                {Math.min(pos + 1, queue.length)} / {queue.length}
              </span>
              <span className="pill">✓ {sessionAcc}%</span>
            </div>
          </div>

          <div className="study-progress-bar">
            <span style={{ width: `${progressPct}%` }} />
          </div>

          <div className="fade" key={`${current.id}-${pos}`}>
            <Flashcard card={current} onGrade={(g) => handleGrade(current, g)} />
          </div>

          <p className="muted" style={{ textAlign: "center", marginTop: 22, fontSize: "0.82rem" }}>
            Shortcuts: <span className="kbd">Space</span> reveal ·{" "}
            <span className="kbd">1</span>–<span className="kbd">4</span> grade
          </p>
        </div>
      </main>
    </>
  );
}

function modeLabel(mode: string): string {
  if (mode === "mistakes") return "Reviewing mistakes";
  if (mode === "due") return "Due for review";
  return "Adaptive";
}

function resultMessage(acc: number): string {
  if (acc >= 90) return "Excellent recall. Keep spacing these out so they stay solid through interview day.";
  if (acc >= 70) return "Strong session. The cards you missed have been rescheduled to come back — that's exactly how it should work.";
  if (acc >= 50) return "Good work pushing through the hard ones. Run another round soon; repetition on the misses is where the gains are.";
  return "This was a tough set — that means you found your growth edge. Come back to it tomorrow; it gets easier fast with repetition.";
}

export default function StudyPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header />
          <div className="container">
            <p className="muted">Loading…</p>
          </div>
        </>
      }
    >
      <StudyInner />
    </Suspense>
  );
}
