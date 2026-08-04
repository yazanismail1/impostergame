import { StudyState } from "./types";

const STORAGE_KEY = "cpt.study-state.v1";
const STATE_VERSION = 1;

export function createEmptyState(): StudyState {
  const now = Date.now();
  return {
    version: STATE_VERSION,
    progress: {},
    history: [],
    totalReviewed: 0,
    totalCorrect: 0,
    createdAt: now,
    lastActive: now,
  };
}

/** Load persisted state from localStorage, tolerating corruption / SSR. */
export function loadState(): StudyState {
  if (typeof window === "undefined") return createEmptyState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    if (!parsed || typeof parsed !== "object") return createEmptyState();
    // Merge with defaults so older/partial states still load.
    const base = createEmptyState();
    return {
      ...base,
      ...parsed,
      version: STATE_VERSION,
      progress: parsed.progress ?? {},
      history: parsed.history ?? [],
      totalReviewed: parsed.totalReviewed ?? 0,
      totalCorrect: parsed.totalCorrect ?? 0,
      createdAt: parsed.createdAt ?? base.createdAt,
    };
  } catch {
    return createEmptyState();
  }
}

/** Persist state to localStorage. No-ops on the server. */
export function saveState(state: StudyState): void {
  if (typeof window === "undefined") return;
  try {
    state.lastActive = Date.now();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota errors etc. are non-fatal — studying still works in-memory.
  }
}

export function resetState(): StudyState {
  const fresh = createEmptyState();
  saveState(fresh);
  return fresh;
}

/** Export the current state as a downloadable JSON string (backup). */
export function exportState(state: StudyState): string {
  return JSON.stringify(state, null, 2);
}

/** Import a previously exported state. Returns null if invalid. */
export function importState(json: string): StudyState | null {
  try {
    const parsed = JSON.parse(json) as StudyState;
    if (!parsed || typeof parsed !== "object" || !("progress" in parsed)) {
      return null;
    }
    const merged = { ...createEmptyState(), ...parsed, version: STATE_VERSION };
    saveState(merged);
    return merged;
  } catch {
    return null;
  }
}
