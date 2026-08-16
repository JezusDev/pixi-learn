import type { Position, Velocity } from '../../../shared/math/math';

export function updateBouncingBall(position: Position, velocity: Velocity, radius: number, width: number, height: number, deltaSeconds: number): void {
  position.x += velocity.x * deltaSeconds; position.y += velocity.y * deltaSeconds;
  if (position.x < radius || position.x > width - radius) velocity.x *= -1;
  if (position.y < radius || position.y > height - radius) velocity.y *= -1;
  position.x = Math.min(width - radius, Math.max(radius, position.x));
  position.y = Math.min(height - radius, Math.max(radius, position.y));
}
