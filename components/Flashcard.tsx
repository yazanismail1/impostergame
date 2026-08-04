"use client";

import { useEffect, useState } from "react";
import { Card, Grade, CATEGORY_META } from "@/lib/types";

interface Props {
  card: Card;
  onGrade: (grade: Grade) => void;
}

/**
 * A single study card. Two interaction modes:
 *  - Cards with `choices` are answered by selecting an option (auto-graded).
 *  - Open cards are flipped to reveal the model answer, then self-graded
 *    (Again / Hard / Good / Easy) in the spirit of spaced-repetition apps.
 */
export default function Flashcard({ card, onGrade }: Props) {
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const meta = CATEGORY_META[card.category];
  const isMC = Array.isArray(card.choices) && card.correctIndex != null;

  // Reset per card.
  useEffect(() => {
    setRevealed(false);
    setPicked(null);
  }, [card.id]);

  // Keyboard shortcuts: space/enter to reveal; 1-4 to grade; for MC, 1-4 pick.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (!revealed) {
        if (isMC) {
          const n = Number(e.key);
          if (n >= 1 && n <= (card.choices?.length ?? 0)) {
            pick(n - 1);
          }
        } else if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          setRevealed(true);
        }
        return;
      }
      // revealed -> grading
      if (e.key === "1") onGrade("again");
      else if (e.key === "2") onGrade("hard");
      else if (e.key === "3") onGrade("good");
      else if (e.key === "4") onGrade("easy");
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed, card.id]);

  function pick(i: number) {
    if (picked !== null) return;
    setPicked(i);
    setRevealed(true);
  }

  const mcCorrect = isMC && picked === card.correctIndex;

  return (
    <div>
      <div className={`flashcard ${revealed && !isMC ? "flipped" : ""}`}>
        <div className="flashcard-inner">
          {/* FRONT */}
          <div className="face front">
            <div className="q-topic">
              <span
                className="pill"
                style={{ borderColor: meta.color, color: meta.color }}
              >
                {meta.short}
              </span>
              <span className="pill">{card.topic}</span>
              <span className="pill">
                {"★".repeat(card.difficulty)}
                <span style={{ opacity: 0.35 }}>{"★".repeat(3 - card.difficulty)}</span>
              </span>
              {meta.kind === "interview" && (
                <span className="pill interview">Interview</span>
              )}
            </div>

            <div className="question">{card.question}</div>

            {isMC ? (
              <div className="choices">
                {card.choices!.map((c, i) => {
                  let cls = "choice";
                  if (picked !== null) {
                    if (i === card.correctIndex) cls += " correct";
                    else if (i === picked) cls += " wrong";
                  }
                  return (
                    <button
                      key={i}
                      className={cls}
                      disabled={picked !== null}
                      onClick={() => pick(i)}
                    >
                      <span style={{ opacity: 0.6, marginRight: 8 }}>{i + 1}.</span>
                      {c}
                    </button>
                  );
                })}
              </div>
            ) : (
              <>
                <div style={{ flex: 1 }} />
                <div className="face-hint">
                  Think of your answer, then press{" "}
                  <span className="kbd">Space</span> or tap to reveal.
                </div>
              </>
            )}
          </div>

          {/* BACK (open cards only) */}
          {!isMC && (
            <div className="face back">
              <div className="q-topic">
                <span
                  className="pill"
                  style={{ borderColor: meta.color, color: meta.color }}
                >
                  {meta.short}
                </span>
                <span className="pill">{card.topic}</span>
              </div>
              <div className="answer-label">Model answer</div>
              <div className="answer-scroll">
                <div className="answer">{card.answer}</div>
                {card.keyPoints && card.keyPoints.length > 0 && (
                  <div className="keypoints">
                    <div className="kp-label">Hit these points</div>
                    <div className="kp-list">
                      {card.keyPoints.map((k, i) => (
                        <span className="kp" key={i}>
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controls below the card */}
      {isMC ? (
        picked !== null ? (
          <>
            <div
              className="coach"
              style={{
                borderColor: mcCorrect
                  ? "rgba(52,211,153,.5)"
                  : "rgba(248,113,113,.5)",
              }}
            >
              <span className="ico">{mcCorrect ? "✅" : "📌"}</span>
              <span>
                {mcCorrect
                  ? "Correct. Locking it in as known."
                  : "Not quite — this one will come back so it sticks. Review the highlighted correct answer above."}
              </span>
            </div>
            <button
              className="btn primary block"
              onClick={() => onGrade(mcCorrect ? "good" : "again")}
            >
              Continue →
            </button>
          </>
        ) : (
          <div className="face-hint">
            Select an answer (or press <span className="kbd">1</span>–
            <span className="kbd">{card.choices!.length}</span>).
          </div>
        )
      ) : !revealed ? (
        <button className="btn primary block" onClick={() => setRevealed(true)}>
          Reveal answer
        </button>
      ) : (
        <>
          <div className="face-hint" style={{ marginTop: 0, marginBottom: 12 }}>
            How well did you know it? Be honest — this decides what comes back.
          </div>
          <div className="grade-row">
            <button className="grade-btn again" onClick={() => onGrade("again")}>
              Again
              <small>didn&apos;t know · 1</small>
            </button>
            <button className="grade-btn hard" onClick={() => onGrade("hard")}>
              Hard
              <small>shaky · 2</small>
            </button>
            <button className="grade-btn good" onClick={() => onGrade("good")}>
              Good
              <small>got it · 3</small>
            </button>
            <button className="grade-btn easy" onClick={() => onGrade("easy")}>
              Easy
              <small>solid · 4</small>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
