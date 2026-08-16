import { PRIZES, type SpinResult } from '../domain/types';

export interface SpinApi {
  requestSpin(signal: AbortSignal): Promise<SpinResult>;
  failNextRequest(): void;
}

export class MockSpinApi implements SpinApi {
  private shouldFail = false;

  failNextRequest(): void {
    this.shouldFail = true;
  }

  requestSpin(signal: AbortSignal): Promise<SpinResult> {
    return new Promise((resolve, reject) => {
      const timeout = window.setTimeout(() => {
        signal.removeEventListener('abort', onAbort);
        if (this.shouldFail) {
          this.shouldFail = false;
          reject(new Error('Mock API: временная ошибка сервера'));
          return;
        }
        const index = crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
        const prize = PRIZES[index % PRIZES.length];
        if (!prize) { reject(new Error('Mock API returned unknown prize')); return; }
        resolve({ prizeId: prize.id, value: prize.value });
      }, 700);
      const onAbort = () => {
        window.clearTimeout(timeout);
        reject(new DOMException('Spin request aborted', 'AbortError'));
      };
      signal.addEventListener('abort', onAbort, { once: true });
    });
  }
}
