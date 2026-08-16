import type { SpinResult } from '../domain/types';
export type SpinHistory = { result: SpinResult; finishedAt: number };
export function appendHistory(history: readonly SpinHistory[], result: SpinResult): readonly SpinHistory[] { return [...history, { result, finishedAt: Date.now() }].slice(-20); }
export function animationDuration(prefersReducedMotion: boolean): number { return prefersReducedMotion ? 800 : 4300; }
