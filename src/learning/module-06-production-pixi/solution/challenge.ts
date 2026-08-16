export type CelebrationOverlay = { pause(): void; resume(): void; resize(width: number, height: number): void; destroy(): void };
export function createCelebrationOverlay(callbacks: CelebrationOverlay): CelebrationOverlay { return callbacks; }
