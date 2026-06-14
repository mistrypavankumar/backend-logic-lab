"use client";

import { useCallback, useSyncExternalStore } from "react";

// Minimal localStorage progress for the backend lab — completed lessons +
// challenges, shared across the tab via a tiny external store.
const KEY = "bll-progress-v1";

export interface ProgressState {
  completedLessons: string[];
  completedChallenges: string[];
}

const EMPTY: ProgressState = { completedLessons: [], completedChallenges: [] };

let current: ProgressState | null = null;
const listeners = new Set<() => void>();

function read(): ProgressState {
  if (current) return current;
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    current = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    current = EMPTY;
  }
  return current ?? EMPTY;
}

function write(next: ProgressState) {
  current = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

export function useProgress() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const loaded = state !== EMPTY;

  const toggleLesson = useCallback(
    (id: string) => write({ ...read(), completedLessons: toggle(read().completedLessons, id) }),
    []
  );
  const toggleChallenge = useCallback(
    (id: string) =>
      write({ ...read(), completedChallenges: toggle(read().completedChallenges, id) }),
    []
  );
  const completeChallenge = useCallback((id: string) => {
    const s = read();
    if (!s.completedChallenges.includes(id))
      write({ ...s, completedChallenges: [...s.completedChallenges, id] });
  }, []);

  const isLessonDone = useCallback((id: string) => state.completedLessons.includes(id), [state]);
  const isChallengeDone = useCallback(
    (id: string) => state.completedChallenges.includes(id),
    [state]
  );

  return { state, loaded, toggleLesson, toggleChallenge, completeChallenge, isLessonDone, isChallengeDone };
}
