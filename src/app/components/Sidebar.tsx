import type { CourseModule, LessonId } from '../../learning/types';

type SidebarProps = {
  modules: readonly CourseModule[];
  activeId: LessonId;
  completed: ReadonlySet<LessonId>;
  onSelect: (id: LessonId) => void;
};

export function Sidebar({ modules, activeId, completed, onSelect }: SidebarProps) {
  const total = modules.reduce((sum, module) => sum + module.lessons.length, 0);
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">PX</span><div><strong>PixiJS Learning Lab</strong><small>from browser frames to production</small></div></div>
      <div className="progress-summary"><span>{completed.size} / {total}</span><div><i style={{ width: `${completed.size / total * 100}%` }} /></div></div>
      <nav aria-label="Course modules">
        {modules.map((module) => (
          <details key={module.id} open={module.lessons.some((lesson) => lesson.id === activeId)}>
            <summary><span>Module {module.id}</span><strong>{module.title}</strong></summary>
            <ol>
              {module.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <button className={lesson.id === activeId ? 'active' : ''} onClick={() => onSelect(lesson.id)}>
                    <span className={`completion-dot ${completed.has(lesson.id) ? 'done' : ''}`}>{completed.has(lesson.id) ? '✓' : lesson.id}</span>
                    <span>{lesson.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </details>
        ))}
      </nav>
    </aside>
  );
}
