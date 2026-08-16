import type { GameSnapshot, SpinResult } from '../domain/types';
export function lesson71Transition(snapshot: GameSnapshot, event: string): GameSnapshot { /* TODO: validate explicit transitions. */ void event; return snapshot; }
export function lesson72RequestSpin(signal: AbortSignal): Promise<SpinResult> { /* TODO: server-authoritative mock + abort. */ void signal; return Promise.reject(new Error('TODO 7.2')); }
export function lesson73ResizeWheel(width: number, height: number): number { /* TODO: compute radius without touching rotation. */ void width; void height; return 0; }
export function lesson74TargetRotation(current: number, prizeIndex: number, sectors: number): number { /* TODO: normalized target + turns. */ void prizeIndex; void sectors; return current; }
export function lesson75CanSpin(snapshot: GameSnapshot): boolean { /* TODO: controller invariant. */ void snapshot; return true; }
export function lesson76UnmountDuringAsync(): void { /* TODO: abort request + remove ticker + destroyed guard. */ }
