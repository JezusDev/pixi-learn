import type { Sprite, Ticker } from 'pixi.js';
import type { Particle } from '../start/exercises';
export function lesson41Tick(sprite: Sprite, ticker: Ticker): void { sprite.x += 180 * Math.min(ticker.elapsedMS, 50) / 1000; }
export function lesson42Velocity(particle: Particle, dt: number): void { particle.sprite.x += particle.velocityX * dt; particle.sprite.y += particle.velocityY * dt; }
export function lesson43Gravity(particle: Particle, gravity: number, dt: number): void { particle.velocityY += gravity * dt; lesson42Velocity(particle, dt); }
export function lesson44Recycle(particle: Particle, width: number): void { particle.sprite.position.set(Math.random() * width, -30); particle.velocityY = 100 + Math.random() * 160; }
export function lesson46Ease(progress: number): number { return progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2; }
export function lesson47Lerp(start: number, target: number, progress: number): number { return start + (target - start) * progress; }
