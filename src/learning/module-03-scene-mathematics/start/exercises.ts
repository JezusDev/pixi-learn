import type { Container, FederatedPointerEvent, Sprite } from 'pixi.js';
import type { Position } from '../../../shared/math/math';

export function lesson31Pointer(event: FederatedPointerEvent): Position { /* TODO: вернуть global x/y. */ void event; return { x: 0, y: 0 }; }
export function lesson32Global(sprite: Sprite): Position { /* TODO: getGlobalPosition. */ void sprite; return { x: 0, y: 0 }; }
export function lesson33Anchor(sprite: Sprite): void { /* TODO: сравнить 0 и 0.5. */ void sprite; }
export function lesson34Pivot(container: Container): void { /* TODO: pivot в local pixels. */ void container; }
export function lesson35Hierarchy(a: Container, b: Container, sprite: Sprite): void { /* TODO: A→B→Sprite. */ void a; void b; void sprite; }
export function lesson36Normalize(vector: Position): Position { /* TODO: zero-safe magnitude + normalization. */ void vector; return { x: 0, y: 0 }; }
