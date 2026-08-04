import {
  Card,
  CardProgress,
  Category,
  Grade,
  StudyState,
} from "./types";
import { ALL_CARDS, CARD_BY_ID } from "./cards";

// ----------------------------------------------------------------------------
// Adaptive study engine.
//
// Combines a Leitner-style spaced-repetition schedule with weak-spot targeting:
//  * Each card lives in a "box" (0..5); higher boxes = longer intervals.
//  * A wrong answer sends a card back to box 0 and marks it due immediately,
//    so missed questions are re-asked within the same session.
//  * Card selection is WEIGHTED so that cards from a user's weaker categories
//    (and cards personally missed most) are far more likely to appear.
// ----------------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;

// Interval (ms) for each Leitner box after a correct answer.
// Box 0 is effectively "still learning" — re-shown soon within the session.
const BOX_INTERVALS = [
  0, // box 0: due immediately (same session)
  1 * DAY, // box 1
  2 * DAY, // box 2
  4 * DAY, // box 3
  8 * DAY, // box 4
  16 * DAY, // box 5
];
const MAX_BOX = BOX_INTERVALS.length - 1;

// A short in-session re-show delay for "again"/"hard" so the card comes back
// a few cards later rather than immediately (avoids answering from echo memory).
const RELEARN_DELAY = 90 * 1000; // 90s

export function getProgress(state: StudyState, id: string): CardProgress {
  return (
    state.progress[id] ?? {
      id,
      box: 0,
      dueAt: 0,
      correct: 0,
      wrong: 0,
      streak: 0,
      lastSeen: 0,
      lapses: 0,
    }
  );
}

export interface CategoryStat {
  category: Category;
  total: number;
  seen: number;
  correct: number;
  wrong: number;
  /** 0..1 accuracy, or null if never attempted. */
  accuracy: number | null;
  /** Cards currently due for review. */
  due: number;
  /** 0..1 mastery estimate blending accuracy and coverage. */
  mastery: number;
}

/** Per-category performance, used both for the dashboard and for weighting. */
export function categoryStats(
  state: StudyState,
  now: number = Date.now()
): CategoryStat[] {
  const byCat = new Map<Category, Card[]>();
  for (const card of ALL_CARDS) {
    const arr = byCat.get(card.category) ?? [];
    arr.push(card);
    byCat.set(card.category, arr);
  }

  const stats: CategoryStat[] = [];
  byCat.forEach((cards, category) => {
    let seen = 0;
    let correct = 0;
    let wrong = 0;
    let due = 0;
    for (const card of cards) {
      const p = state.progress[card.id];
      if (p && (p.correct > 0 || p.wrong > 0)) {
        seen += 1;
        correct += p.correct;
        wrong += p.wrong;
      }
      // A card is "due" if never seen or its dueAt has passed.
      if (!p || p.dueAt <= now) due += 1;
    }
    const attempts = correct + wrong;
    const accuracy = attempts > 0 ? correct / attempts : null;
    const coverage = cards.length > 0 ? seen / cards.length : 0;
    // Mastery blends how accurate you are with how much you've covered.
    const mastery = accuracy === null ? 0 : accuracy * (0.4 + 0.6 * coverage);
    stats.push({
      category,
      total: cards.length,
      seen,
      correct,
      wrong,
      accuracy,
      due,
      mastery,
    });
  });
  return stats;
}

/** How "weak" a category is (higher = weaker = should be practiced more). */
function categoryWeakness(stat: CategoryStat): number {
  // Unseen categories get a moderate-high weight so they get covered.
  if (stat.accuracy === null) return 0.7;
  // Weakness is the inverse of accuracy, nudged by coverage so barely-seen
  // categories aren't judged solely on one or two lucky/unlucky answers.
  const inverseAcc = 1 - stat.accuracy;
  return Math.max(0.05, inverseAcc);
}

/** Per-card selection weight — the core of the adaptive ordering. */
function cardWeight(
  card: Card,
  progress: CardProgress,
  weaknessByCat: Map<Category, number>,
  now: number
): number {
  // Base weight from how weak the card's category is.
  const catWeak = weaknessByCat.get(card.category) ?? 0.5;
  let w = 0.5 + 2.5 * catWeak;

  // Personal history with this specific card.
  const attempts = progress.correct + progress.wrong;
  if (attempts === 0) {
    // New cards get a solid baseline so they enter rotation.
    w *= 1.4;
  } else {
    const cardAcc = progress.correct / attempts;
    // Missed cards are boosted strongly.
    w *= 1 + 2.2 * (1 - cardAcc);
  }

  // Leech boost: repeatedly forgotten cards get extra priority.
  w *= 1 + 0.5 * Math.min(progress.lapses, 4);

  // Overdue boost: the longer past due, the more it matters.
  if (progress.dueAt > 0 && now > progress.dueAt) {
    const overdueDays = (now - progress.dueAt) / DAY;
    w *= 1 + Math.min(overdueDays, 5) * 0.15;
  }

  // Lower-box (less learned) cards weighted slightly higher.
  w *= 1 + (MAX_BOX - progress.box) * 0.05;

  return Math.max(0.01, w);
}

export interface SessionOptions {
  /** Restrict to these categories; empty/undefined = all. */
  categories?: Category[];
  /** Number of cards to include in the queue. */
  size?: number;
  /** Only include cards currently due (spaced-repetition mode). */
  dueOnly?: boolean;
  /** Only include cards the user has previously gotten wrong (review mistakes). */
  mistakesOnly?: boolean;
  /** Deterministic seed for reproducible ordering (used in tests). */
  seed?: number;
}

// Small deterministic PRNG so ordering can be seeded in tests but is otherwise
// effectively random per session.
function makeRng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 0xffffffff;
  };
}

/**
 * Build an ordered study queue. Cards are chosen by weighted sampling without
 * replacement so weak-spot cards appear more often but ordering still varies.
 */
export function buildQueue(
  state: StudyState,
  opts: SessionOptions = {},
  now: number = Date.now()
): Card[] {
  const size = opts.size ?? 20;
  const rng = makeRng(opts.seed ?? (((now ^ (now >>> 11)) >>> 0) || 1));

  const stats = categoryStats(state, now);
  const weaknessByCat = new Map<Category, number>();
  for (const s of stats) weaknessByCat.set(s.category, categoryWeakness(s));

  const catFilter =
    opts.categories && opts.categories.length > 0
      ? new Set(opts.categories)
      : null;

  // Candidate pool.
  let pool = ALL_CARDS.filter((c) => (catFilter ? catFilter.has(c.category) : true));

  if (opts.mistakesOnly) {
    pool = pool.filter((c) => {
      const p = state.progress[c.id];
      return p && p.wrong > 0 && p.wrong >= p.correct - p.wrong; // net-missed
    });
    // Fallback: if nothing matches strictly, use any card ever missed.
    if (pool.length === 0) {
      pool = ALL_CARDS.filter((c) => {
        const p = state.progress[c.id];
        return p && p.wrong > 0;
      });
    }
  }

  if (opts.dueOnly) {
    const due = pool.filter((c) => {
      const p = state.progress[c.id];
      return !p || p.dueAt <= now;
    });
    // If nothing is due, fall back to the full pool so studying is never blocked.
    if (due.length > 0) pool = due;
  }

  // Weighted sampling without replacement.
  const weighted = pool.map((card) => ({
    card,
    weight: cardWeight(card, getProgress(state, card.id), weaknessByCat, now),
  }));

  const chosen: Card[] = [];
  const target = Math.min(size, weighted.length);
  while (chosen.length < target && weighted.length > 0) {
    const totalW = weighted.reduce((sum, x) => sum + x.weight, 0);
    let r = rng() * totalW;
    let idx = 0;
    for (let i = 0; i < weighted.length; i++) {
      r -= weighted[i].weight;
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    chosen.push(weighted[idx].card);
    weighted.splice(idx, 1);
  }

  return chosen;
}

export interface GradeResult {
  state: StudyState;
  correct: boolean;
}

/**
 * Apply a grade to a card and return updated state (immutably-ish; caller
 * should treat the returned object as the new state). Also handles the
 * "wrong answers must be asked again" requirement by resetting the box and
 * making the card due immediately.
 */
export function gradeCard(
  state: StudyState,
  cardId: string,
  grade: Grade,
  now: number = Date.now()
): GradeResult {
  const prev = getProgress(state, cardId);
  const correct = grade === "good" || grade === "easy";

  let box = prev.box;
  let dueAt: number;
  let streak = prev.streak;
  let lapses = prev.lapses;

  if (grade === "again") {
    // Wrong: back to the start, re-show shortly, count a lapse if it was learned.
    if (prev.box >= 2) lapses += 1;
    box = 0;
    streak = 0;
    dueAt = now + RELEARN_DELAY;
  } else if (grade === "hard") {
    // Struggled: keep box low, re-show soon.
    box = Math.max(0, Math.min(prev.box, 1));
    streak = 0;
    dueAt = now + RELEARN_DELAY;
  } else if (grade === "good") {
    box = Math.min(MAX_BOX, prev.box + 1);
    streak = prev.streak + 1;
    dueAt = now + BOX_INTERVALS[box];
  } else {
    // easy: jump ahead two boxes.
    box = Math.min(MAX_BOX, prev.box + 2);
    streak = prev.streak + 1;
    dueAt = now + BOX_INTERVALS[box];
  }

  const updated: CardProgress = {
    id: cardId,
    box,
    dueAt,
    correct: prev.correct + (correct ? 1 : 0),
    wrong: prev.wrong + (correct ? 0 : 1),
    streak,
    lastSeen: now,
    lapses,
  };

  const today = toDateKey(now);
  const history = [...state.history];
  const idx = history.findIndex((h) => h.date === today);
  if (idx >= 0) {
    history[idx] = {
      date: today,
      reviewed: history[idx].reviewed + 1,
      correct: history[idx].correct + (correct ? 1 : 0),
    };
  } else {
    history.push({ date: today, reviewed: 1, correct: correct ? 1 : 0 });
  }

  const newState: StudyState = {
    ...state,
    progress: { ...state.progress, [cardId]: updated },
    history,
    totalReviewed: state.totalReviewed + 1,
    totalCorrect: state.totalCorrect + (correct ? 1 : 0),
    lastActive: now,
  };

  return { state: newState, correct };
}

export function toDateKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// ---- Aggregate stats for the dashboard ----

export interface OverallStats {
  totalCards: number;
  seenCards: number;
  dueCards: number;
  masteredCards: number; // box >= 4
  overallAccuracy: number | null;
  currentStreakDays: number;
}

export function overallStats(
  state: StudyState,
  now: number = Date.now()
): OverallStats {
  let seen = 0;
  let due = 0;
  let mastered = 0;
  for (const card of ALL_CARDS) {
    const p = state.progress[card.id];
    if (p && (p.correct > 0 || p.wrong > 0)) seen += 1;
    if (!p || p.dueAt <= now) due += 1;
    if (p && p.box >= 4) mastered += 1;
  }
  const attempts = state.totalReviewed;
  const overallAccuracy = attempts > 0 ? state.totalCorrect / attempts : null;

  return {
    totalCards: ALL_CARDS.length,
    seenCards: seen,
    dueCards: due,
    masteredCards: mastered,
    overallAccuracy,
    currentStreakDays: computeStreakDays(state, now),
  };
}

function computeStreakDays(state: StudyState, now: number): number {
  if (state.history.length === 0) return 0;
  const days = new Set(state.history.filter((h) => h.reviewed > 0).map((h) => h.date));
  let streak = 0;
  const cursor = new Date(now);
  // Allow the streak to count today or, if nothing done today yet, yesterday.
  if (!days.has(toDateKey(cursor.getTime()))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (days.has(toDateKey(cursor.getTime()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// Re-export for consumers that want the raw list.
export { ALL_CARDS, CARD_BY_ID };
