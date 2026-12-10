export type LoopModel = { x: number; velocity: number };

export function lesson11Draw(context: CanvasRenderingContext2D): void {
  context.fillStyle = '#62d9ff';
  context.fillRect(72, 72, 150, 82);

  context.beginPath();
  context.arc(330, 113, 42, 0, Math.PI * 2);
  context.fillStyle = '#ffcc66';
  context.fill();

  context.fillStyle = '#9b8cff';
  context.fillRect(430, 65, 52, 96);

  context.fillStyle = '#53e0a1';
  context.fillRect(510, 95, 110, 40);
}

export function lesson12StartLoop(context: CanvasRenderingContext2D): () => void {
  let requestId = 0;
  let x = 40;

  function frame(): void {
    requestId = requestAnimationFrame(frame);
    // TODO 1.2: храните x вне frame, очистите canvas и заново нарисуйте квадрат.
    x += 5
    if (x > context.canvas.width + 40) {
      x = -40
    }
    context.reset();
    context.fillStyle = '#ffcc66';
    context.fillRect(x, 40, 50, 50)
    void context;
  }
  requestId = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(requestId);
}

export function lesson13FrameDependent(model: LoopModel): void {
  // TODO 1.3: намеренно примените `model.x += 5` и измерьте px/s при разных FPS.
  model.x += 5
  void model;
}

export function lesson14TimeBased(model: LoopModel, deltaMS: number): void {
  // TODO 1.4: clamp delta, переведите ms в seconds и примените velocity.
  if (model.velocity < 250) {
    model.velocity += 15 * (deltaMS / 1000);
  }
  model.x += model.velocity * (deltaMS / 1000);
  void model; void deltaMS;
}

export function lesson15Update(model: LoopModel, deltaSeconds: number): void {
  // TODO 1.5: эта функция меняет только model и не вызывает Canvas API.
  model.x += model.velocity * deltaSeconds
  void model; void deltaSeconds;
}
