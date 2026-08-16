import type { Container, Ticker } from 'pixi.js';
import { easeInOutCubic } from '../../../shared/math/math';
import { targetRotationForPrize } from './wheelMath';

export class WheelAnimation {
  private activeCallback: ((ticker: Ticker) => void) | null = null;
  private rejectActive: ((reason: Error) => void) | null = null;

  constructor(private readonly wheel: Container, private readonly ticker: Ticker) {}

  spinTo(prizeIndex: number, sectorCount: number): Promise<void> {
    if (this.activeCallback) return Promise.reject(new Error('Wheel animation is already running'));
    const start = this.wheel.rotation;
    const target = targetRotationForPrize(start, prizeIndex, sectorCount);
    const durationMS = 4300;
    let elapsedMS = 0;
    return new Promise((resolve, reject) => {
      this.rejectActive = reject;
      const update = () => {
        elapsedMS += Math.min(this.ticker.elapsedMS, 50);
        const progress = Math.min(elapsedMS / durationMS, 1);
        this.wheel.rotation = start + (target - start) * easeInOutCubic(progress);
        if (progress === 1) {
          // Exact assignment prevents accumulated floating-point integration error.
          this.wheel.rotation = target;
          this.ticker.remove(update); this.activeCallback = null; this.rejectActive = null; resolve();
        }
      };
      this.activeCallback = update;
      this.ticker.add(update);
    });
  }

  destroy(): void {
    if (this.activeCallback) this.ticker.remove(this.activeCallback);
    this.rejectActive?.(new Error('Wheel animation cancelled during teardown'));
    this.activeCallback = null; this.rejectActive = null;
  }
}
