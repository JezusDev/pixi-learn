import { PRIZES, type GameSnapshot, type SpinResult } from '../domain/types';
import type { SpinApi } from '../api/mockSpinApi';
import { initialGameSnapshot, transition } from '../state/gameMachine';
import type { WheelScene } from './WheelScene';
import type { WheelAnimation } from './WheelAnimation';

export class GameController {
  private snapshot: GameSnapshot = initialGameSnapshot;
  private requestController: AbortController | null = null;
  private destroyed = false;

  constructor(
    private readonly api: SpinApi,
    private readonly scene: WheelScene,
    private readonly animation: WheelAnimation,
    private readonly onChange: (snapshot: GameSnapshot) => void,
  ) {}

  ready(): void { this.send({ type: 'LOADED' }); }

  async spin(): Promise<void> {
    if (this.destroyed || this.snapshot.status !== 'READY') return;
    this.send({ type: 'SPIN_REQUESTED' });
    this.requestController = new AbortController();
    try {
      const result = await this.api.requestSpin(this.requestController.signal);
      if (this.destroyed) return;
      this.send({ type: 'RESULT_RECEIVED', result });
      const prizeIndex = PRIZES.findIndex((prize) => prize.id === result.prizeId);
      if (prizeIndex < 0) throw new Error('API returned a prize absent from the wheel');
      await this.animation.spinTo(prizeIndex, PRIZES.length);
      if (!this.destroyed) this.send({ type: 'ANIMATION_FINISHED' });
    } catch (error) {
      if (this.destroyed || (error instanceof DOMException && error.name === 'AbortError')) return;
      this.send({ type: 'FAILED', message: error instanceof Error ? error.message : 'Unknown game error' });
    } finally {
      this.requestController = null;
    }
  }

  acknowledgeResult(): void { if (this.snapshot.status === 'SHOWING_RESULT') this.send({ type: 'RESULT_ACKNOWLEDGED' }); }
  retry(): void { if (this.snapshot.status === 'ERROR') this.send({ type: 'RETRY' }); }
  failNextRequest(): void { this.api.failNextRequest(); }
  resize(width: number, height: number): void { this.scene.resize(width, height); }
  getSnapshot(): GameSnapshot { return this.snapshot; }

  destroy(): void {
    this.destroyed = true; this.requestController?.abort(); this.animation.destroy(); this.scene.destroy();
  }

  private send(event: Parameters<typeof transition>[1]): void {
    this.snapshot = transition(this.snapshot, event); this.onChange(this.snapshot);
  }
}

export function isSpinResult(value: SpinResult | null): value is SpinResult { return value !== null; }
