export type LoopModel = { x: number; velocity: number };

export function lesson11Draw(context: CanvasRenderingContext2D): void {
  context.fillStyle = '#62d9ff';
  context.fillRect(72, 72, 150, 82);
  // TODO 1.1: добавьте circle и ещё две фигуры. Не копируйте solution до самостоятельной попытки.
}

export function lesson12StartLoop(context: CanvasRenderingContext2D): () => void {
  let requestId = 0;
  function frame(): void {
    requestId = requestAnimationFrame(frame);
    // TODO 1.2: храните x вне frame, очистите canvas и заново нарисуйте квадрат.
    void context;
  }
  requestId = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(requestId);
}

export function lesson13FrameDependent(model: LoopModel): void {
  // TODO 1.3: намеренно примените `model.x += 5` и измерьте px/s при разных FPS.
  void model;
}

export function lesson14TimeBased(model: LoopModel, deltaMS: number): void {
  // TODO 1.4: clamp delta, переведите ms в seconds и примените velocity.
  void model; void deltaMS;
}

export function lesson15Update(model: LoopModel, deltaSeconds: number): void {
  // TODO 1.5: эта функция меняет только model и не вызывает Canvas API.
  void model; void deltaSeconds;
}
