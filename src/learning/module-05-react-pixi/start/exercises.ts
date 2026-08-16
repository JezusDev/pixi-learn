import type { Application, Container } from 'pixi.js';
export type BusinessState = { gameStatus: 'READY' | 'PLAYING' | 'WIN'; balance: number; prizeId: string | null };
export type UIState = { isModalOpened: boolean; isMuted: boolean };
export type AnimationState = { x: number; y: number; rotation: number; velocityX: number; particleLife: number };
export async function lesson51Mount(host: HTMLElement): Promise<() => void> { /* TODO: init, append, race-safe cleanup. */ void host; return () => undefined; }
export function lesson52Cleanup(app: Application, scene: Container): void { /* TODO: remove callbacks/events before destroy. */ void app; void scene; }
export function lesson53WrongSetStateEveryFrame(setX: (update: (x: number) => number) => void): void { /* Намеренно WRONG: добавьте setX(x=>x+2), затем сравните. */ void setX; }
export function lesson54ClassifyState(): readonly [BusinessState, UIState, AnimationState] { throw new Error('TODO 5.4: classify state owners'); }
export interface GameCommands { start(): void; showWin(): void; reset(): void }
export function lesson55Controller(): GameCommands { throw new Error('TODO 5.5: return commands hiding scene internals'); }
export function lesson56Declarative(): string { return 'TODO: extend({ Graphics }) and use <pixiGraphics />'; }
