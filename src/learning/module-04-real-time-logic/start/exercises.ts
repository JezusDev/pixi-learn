import type { FederatedPointerEvent, Sprite, Ticker } from 'pixi.js';
export type Particle = { sprite: Sprite; velocityX: number; velocityY: number; rotationSpeed: number; life: number };
export function lesson41Tick(sprite: Sprite, ticker: Ticker): void { /* TODO elapsedMS. */ void sprite; void ticker; }
export function lesson42Velocity(particle: Particle, deltaSeconds: number): void { /* TODO x/y += velocity*dt. */ void particle; void deltaSeconds; }
export function lesson43Gravity(particle: Particle, gravity: number, deltaSeconds: number): void { /* TODO gravity→velocity→position. */ void particle; void gravity; void deltaSeconds; }
export function lesson44Recycle(particle: Particle, width: number): void { /* TODO reset offscreen coin. */ void particle; void width; }
export function lesson45Pointer(event: FederatedPointerEvent): void { /* TODO drive drag state. */ void event; }
export function lesson46Ease(progress: number): number { /* TODO easeInOut. */ return progress; }
export function lesson47Lerp(start: number, target: number, progress: number): number { /* TODO interpolation. */ void target; void progress; return start; }
