import { useEffect, useMemo, useState } from 'react';
import { LessonView } from './components/LessonView';
import { Sidebar } from './components/Sidebar';
import { courseModules, findLesson, firstLesson } from '../learning/course';
import type { LessonId } from '../learning/types';
import { useProgress } from '../shared/hooks/useProgress';

function initialLessonId(): LessonId {
  const hashId = window.location.hash.replace('#lesson-', '');
  const lesson = findLesson(hashId) ?? firstLesson;
  if (!lesson) throw new Error('Course has no lessons');
  return lesson.id;
}

export function App() {
  const [activeId, setActiveId] = useState(initialLessonId);
  const { completed, toggle } = useProgress();
  const lesson = useMemo(() => findLesson(activeId), [activeId]);
  const module = courseModules.find((item) => item.lessons.some((entry) => entry.id === activeId));

  useEffect(() => { window.history.replaceState(null, '', `#lesson-${activeId}`); window.scrollTo({ top: 0 }); }, [activeId]);
  if (!lesson || !module) throw new Error(`Unknown lesson: ${activeId}`);

  return <div className="app-shell"><Sidebar modules={courseModules} activeId={activeId} completed={completed} onSelect={setActiveId} /><LessonView lesson={lesson} module={module} completed={completed.has(lesson.id)} onToggleComplete={toggle} /></div>;
}
