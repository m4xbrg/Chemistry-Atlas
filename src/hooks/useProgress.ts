import { useEffect, useMemo, useState } from "react";
import type { ProgressState } from "../types/course";

const STORAGE_KEY = "chemistry-atlas-progress";

const defaultProgress: ProgressState = {
  completedLessons: [],
  attemptedProblems: [],
  correctProblems: [],
  currentUnitId: "unit-0",
  currentLessonId: "lesson-0-1",
};

function loadProgress(): ProgressState {
  if (typeof window === "undefined") {
    return defaultProgress;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultProgress, ...JSON.parse(saved) } : defaultProgress;
  } catch {
    return defaultProgress;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const actions = useMemo(
    () => ({
      markLessonComplete: (lessonId: string) => {
        setProgress((current) => ({
          ...current,
          completedLessons: current.completedLessons.includes(lessonId)
            ? current.completedLessons
            : [...current.completedLessons, lessonId],
          currentLessonId: lessonId,
        }));
      },
      setCurrentLesson: (lessonId: string, unitId = "unit-0") => {
        setProgress((current) => ({
          ...current,
          currentLessonId: lessonId,
          currentUnitId: unitId,
        }));
      },
      recordProblemAttempt: (problemId: string, isCorrect: boolean) => {
        setProgress((current) => ({
          ...current,
          attemptedProblems: current.attemptedProblems.includes(problemId)
            ? current.attemptedProblems
            : [...current.attemptedProblems, problemId],
          correctProblems:
            isCorrect && !current.correctProblems.includes(problemId)
              ? [...current.correctProblems, problemId]
              : current.correctProblems,
        }));
      },
    }),
    [],
  );

  return { progress, ...actions };
}
