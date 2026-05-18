"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "chem-atlas:completed";
const SCORE_KEY = "chem-atlas:quiz-scores";

function readSet(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function readScores(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(SCORE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [scores, setScores] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCompleted(readSet());
    setScores(readScores());
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setCompleted(readSet());
      if (e.key === SCORE_KEY) setScores(readScores());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persistSet = useCallback((next: Set<string>) => {
    setCompleted(new Set(next));
    try {
      localStorage.setItem(KEY, JSON.stringify([...next]));
    } catch {
      /* storage unavailable — progress simply won't persist */
    }
  }, []);

  const toggle = useCallback(
    (slug: string) => {
      const next = readSet();
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      persistSet(next);
    },
    [persistSet]
  );

  const markComplete = useCallback(
    (slug: string) => {
      const next = readSet();
      next.add(slug);
      persistSet(next);
    },
    [persistSet]
  );

  const isComplete = useCallback(
    (slug: string) => completed.has(slug),
    [completed]
  );

  // Records a quiz percentage, keeping only the best score per module.
  const recordScore = useCallback((slug: string, pct: number) => {
    const next = readScores();
    if (next[slug] === undefined || pct > next[slug]) {
      next[slug] = pct;
      setScores({ ...next });
      try {
        localStorage.setItem(SCORE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
    }
  }, []);

  const bestScore = useCallback(
    (slug: string): number | null =>
      scores[slug] === undefined ? null : scores[slug],
    [scores]
  );

  return {
    completed,
    ready,
    toggle,
    markComplete,
    isComplete,
    recordScore,
    bestScore,
  };
}
