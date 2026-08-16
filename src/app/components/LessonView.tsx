import { Suspense, useEffect, useState } from 'react';
import type { CourseModule, Lesson, LessonId } from '../../learning/types';

type LessonViewProps = {
  lesson: Lesson;
  module: CourseModule;
  completed: boolean;
  onToggleComplete: (id: LessonId) => void;
};

export function LessonView({ lesson, module, completed, onToggleComplete }: LessonViewProps) {
  const [visibleHints, setVisibleHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  useEffect(() => { setVisibleHints(0); setShowSolution(false); }, [lesson.id]);
  const Playground = lesson.Playground;

  return (
    <main className="lesson-view">
      <header className="lesson-header">
        <div><span className="eyebrow">Module {module.id} · Lesson {lesson.id}</span><h1>{lesson.title}</h1><p>{module.summary}</p></div>
        <button className={`complete-button ${completed ? 'completed' : ''}`} onClick={() => onToggleComplete(lesson.id)}>{completed ? '✓ Завершён' : 'Отметить завершённым'}</button>
      </header>

      <div className="lesson-grid">
        <section className="theory-card"><div className="section-kicker">1 · ЧТО ИЗУЧАЕМ</div><p>{lesson.what}</p></section>
        <section className="theory-card"><div className="section-kicker">2 · ЗАЧЕМ ЭТО НУЖНО</div><p>{lesson.why}</p></section>
      </div>
      <section className="mental-model"><div className="section-kicker">3 · MENTAL MODEL</div><pre>{lesson.mentalModel}</pre></section>
      <section className="task-card"><div className="section-kicker">4 · ЗАДАНИЕ</div><h2>{lesson.task}</h2><p><strong>Ожидаемое поведение:</strong> {lesson.expected}</p></section>

      <section className="acceptance-card"><div className="section-kicker">5 · ACCEPTANCE CRITERIA</div><ul>{lesson.criteria.map((criterion) => <li key={criterion}>[ ] {criterion}</li>)}</ul></section>

      <section className="exercise-files">
        <div><span>Редактировать START</span><code>{lesson.startFile}</code></div>
        <div><span>Сверить SOLUTION</span><code>{lesson.solutionFile}</code></div>
      </section>

      <section className="playground-section">
        <div className="playground-heading"><div><div className="section-kicker">CANVAS / PIXI PLAYGROUND</div><h2>{showSolution ? 'Эталонное поведение' : 'START workspace'}</h2></div><div className="mode-switch"><button className={!showSolution ? 'active' : ''} onClick={() => setShowSolution(false)}>START</button><button className={showSolution ? 'active solution' : ''} onClick={() => setShowSolution(true)}>SOLUTION</button></div></div>
        <Suspense fallback={<div className="canvas-placeholder">Загрузка playground…</div>}>
          <Playground lessonId={lesson.id} mode={showSolution ? 'solution' : 'start'} />
        </Suspense>
      </section>

      <section className="hints-card"><div className="section-kicker">6 · HINTS</div>
        {lesson.hints.slice(0, visibleHints).map((hint, index) => <p key={hint}><strong>Hint {index + 1}.</strong> {hint}</p>)}
        {visibleHints < lesson.hints.length ? <button onClick={() => setVisibleHints((count) => count + 1)}>Показать hint {visibleHints + 1}</button> : <span className="muted">Все подсказки открыты</span>}
      </section>

      <section className={`solution-card ${showSolution ? 'revealed' : ''}`}>
        <div><div className="section-kicker">7 · SOLUTION EXPLANATION</div><h2>{showSolution ? 'Почему решение работает' : 'Сначала попробуйте сами'}</h2></div>
        {showSolution ? <p>{lesson.solutionExplanation}</p> : <button onClick={() => setShowSolution(true)}>Показать solution и объяснение</button>}
      </section>

      <section className="module-review"><div className="section-kicker">SELF-CHECK · MODULE {module.id}</div><h2>Вопросы для самопроверки</h2>
        <div className="questions">{module.selfCheck.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
        <div className="challenge"><span>OPTIONAL CHALLENGE</span><h3>{module.challenge.title}</h3><p>{module.challenge.task}</p><details><summary>Где solution?</summary><code>{module.challenge.solutionFile}</code></details></div>
      </section>
    </main>
  );
}
