import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "chronus-progress-v1";

interface ProgressState {
  completedLessons: string[];
  quizScore: number | null;
  reflections: Record<string, string>;
}

const defaultState: ProgressState = {
  completedLessons: [],
  quizScore: null,
  reflections: {},
};

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const toggleLesson = useCallback((id: string) => {
    setState((prev) => {
      const has = prev.completedLessons.includes(id);
      return {
        ...prev,
        completedLessons: has
          ? prev.completedLessons.filter((x) => x !== id)
          : [...prev.completedLessons, id],
      };
    });
  }, []);

  const setQuizScore = useCallback((score: number) => {
    setState((prev) => ({ ...prev, quizScore: score }));
  }, []);

  const saveReflection = useCallback((lessonId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      reflections: { ...prev.reflections, [lessonId]: text },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
  }, []);

  return { ...state, toggleLesson, setQuizScore, saveReflection, resetProgress };
}