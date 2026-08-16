import type { Position, Velocity } from '../../../shared/math/math';
export function releaseSlingshot(origin: Position, pointer: Position, power: number): Velocity { return { x: (origin.x - pointer.x) * power, y: (origin.y - pointer.y) * power }; }
