import type { Container, FederatedPointerEvent, Sprite } from 'pixi.js';
import type { Position } from '../../../shared/math/math';
export function lesson31Pointer(event: FederatedPointerEvent): Position { return { x: event.global.x, y: event.global.y }; }
export function lesson32Global(sprite: Sprite): Position { const point = sprite.getGlobalPosition(); return { x: point.x, y: point.y }; }
export function lesson33Anchor(sprite: Sprite): void { sprite.anchor.set(0.5); }
export function lesson34Pivot(container: Container): void { container.pivot.set(70, 0); }
export function lesson35Hierarchy(a: Container, b: Container, sprite: Sprite): void { b.addChild(sprite); a.addChild(b); }
export function lesson36Normalize(vector: Position): Position { const length = Math.hypot(vector.x, vector.y); return length === 0 ? { x: 0, y: 0 } : { x: vector.x / length, y: vector.y / length }; }
