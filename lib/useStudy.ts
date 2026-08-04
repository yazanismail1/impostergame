"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StudyState, Grade } from "./types";
import { loadState, saveState, resetState as resetStored, importState } from "./storage";
import { gradeCard } from "./engine";

/**
 * React hook that owns the persisted study state. It loads from localStorage
 * on mount, keeps an in-memory copy for rendering, and writes back on change.
 */
export function useStudy() {
  const [state, setState] = useState<StudyState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const stateRef = useRef<StudyState | null>(null);

  useEffect(() => {
    const loaded = loadState();
    stateRef.current = loaded;
    setState(loaded);
    setHydrated(true);
  }, []);

  const persist = useCallback((next: StudyState) => {
    stateRef.current = next;
    setState(next);
    saveState(next);
  }, []);

  const grade = useCallback(
    (cardId: string, g: Grade) => {
      const current = stateRef.current;
      if (!current) return;
      const { state: next } = gradeCard(current, cardId, g);
      persist(next);
    },
    [persist]
  );

  const reset = useCallback(() => {
    const fresh = resetStored();
    stateRef.current = fresh;
    setState(fresh);
  }, []);

  const importJson = useCallback((json: string): boolean => {
    const imported = importState(json);
    if (!imported) return false;
    stateRef.current = imported;
    setState(imported);
    return true;
  }, []);

  return { state, hydrated, grade, reset, importJson, persist };
}
