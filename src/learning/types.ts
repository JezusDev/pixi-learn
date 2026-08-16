import type { ComponentType } from 'react';

export type LessonId = `${number}.${number}`;

export type DebugMetric = {
  label: string;
  value: string | number;
};

export type PlaygroundProps = {
  lessonId: LessonId;
  mode: 'start' | 'solution';
};

export type Lesson = {
  id: LessonId;
  title: string;
  what: string;
  why: string;
  mentalModel: string;
  task: string;
  expected: string;
  criteria: readonly string[];
  hints: readonly string[];
  solutionExplanation: string;
  startFile: string;
  solutionFile: string;
  Playground: ComponentType<PlaygroundProps>;
};

export type SelfCheck = {
  question: string;
  answer: string;
};

export type CourseModule = {
  id: number;
  title: string;
  summary: string;
  lessons: readonly Lesson[];
  selfCheck: readonly SelfCheck[];
  challenge: {
    title: string;
    task: string;
    solutionFile: string;
  };
};
