import type { LoopModel } from '../start/exercises';

export function lesson11Draw(context: CanvasRenderingContext2D): void {
  context.fillStyle = '#62d9ff'; context.fillRect(72, 72, 150, 82);
  context.beginPath(); context.arc(330, 113, 42, 0, Math.PI * 2); context.fillStyle = '#ffcc66'; context.fill();
  context.fillStyle = '#9b8cff'; context.fillRect(430, 65, 52, 96);
  context.fillStyle = '#53e0a1'; context.fillRect(510, 95, 110, 40);
}

export function lesson13FrameDependent(model: LoopModel): void { model.x += 5; }

export function lesson14TimeBased(model: LoopModel, deltaMS: number): void {
  const deltaSeconds = Math.min(deltaMS, 100) / 1000;
  model.x += model.velocity * deltaSeconds;
}

export function lesson15Update(model: LoopModel, deltaSeconds: number): void {
  model.x += model.velocity * deltaSeconds;
}

export function render(context: CanvasRenderingContext2D, model: Readonly<LoopModel>): void {
  context.clearRect(0, 0, context.canvas.width, context.canvas.height);
  context.fillRect(model.x, 120, 48, 48);
}
