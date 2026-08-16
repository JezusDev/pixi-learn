export type Position = { x: number; y: number };
export type Velocity = { x: number; y: number };

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const lerp = (start: number, end: number, progress: number): number =>
  start + (end - start) * progress;

export const magnitude = (vector: Position): number => Math.hypot(vector.x, vector.y);

export const normalize = (vector: Position): Position => {
  const length = magnitude(vector);
  return length === 0 ? { x: 0, y: 0 } : { x: vector.x / length, y: vector.y / length };
};

export const easeInCubic = (progress: number): number => progress ** 3;
export const easeOutCubic = (progress: number): number => 1 - (1 - progress) ** 3;
export const easeInOutCubic = (progress: number): number =>
  progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;

export const positiveModulo = (value: number, divisor: number): number =>
  ((value % divisor) + divisor) % divisor;
