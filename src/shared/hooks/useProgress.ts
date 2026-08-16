import { useCallback, useState } from 'react';
import type { LessonId } from '../../learning/types';

const STORAGE_KEY = 'pixijs-learning-lab:progress:v1';

function readProgress(): Set<LessonId> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set<LessonId>(raw ? (JSON.parse(raw) as LessonId[]) : []);
  } catch {
    return new Set<LessonId>();
  }
}

export function useProgress() {
  const [completed, setCompleted] = useState(readProgress);

  const toggle = useCallback((id: LessonId) => {
    setCompleted((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  return { completed, toggle };
}
