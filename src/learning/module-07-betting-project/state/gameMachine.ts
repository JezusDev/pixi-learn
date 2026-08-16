import type { GameSnapshot, GameStatus, SpinResult } from '../domain/types';

export type GameEvent =
  | { type: 'LOADED' }
  | { type: 'SPIN_REQUESTED' }
  | { type: 'RESULT_RECEIVED'; result: SpinResult }
  | { type: 'ANIMATION_FINISHED' }
  | { type: 'RESULT_ACKNOWLEDGED' }
  | { type: 'FAILED'; message: string }
  | { type: 'RETRY' };

const allowed: Record<GameStatus, readonly GameEvent['type'][]> = {
  LOADING: ['LOADED', 'FAILED'],
  READY: ['SPIN_REQUESTED'],
  REQUESTING_RESULT: ['RESULT_RECEIVED', 'FAILED'],
  SPINNING: ['ANIMATION_FINISHED', 'FAILED'],
  SHOWING_RESULT: ['RESULT_ACKNOWLEDGED'],
  ERROR: ['RETRY'],
};

export const initialGameSnapshot: GameSnapshot = { status: 'LOADING', result: null, error: null };

export function transition(snapshot: GameSnapshot, event: GameEvent): GameSnapshot {
  if (!allowed[snapshot.status].includes(event.type)) {
    throw new Error(`Invalid Prize Wheel transition: ${snapshot.status} → ${event.type}`);
  }
  switch (event.type) {
    case 'LOADED': return { status: 'READY', result: null, error: null };
    case 'SPIN_REQUESTED': return { status: 'REQUESTING_RESULT', result: null, error: null };
    case 'RESULT_RECEIVED': return { status: 'SPINNING', result: event.result, error: null };
    case 'ANIMATION_FINISHED': return { ...snapshot, status: 'SHOWING_RESULT' };
    case 'RESULT_ACKNOWLEDGED': return { status: 'READY', result: null, error: null };
    case 'FAILED': return { ...snapshot, status: 'ERROR', error: event.message };
    case 'RETRY': return { status: 'READY', result: null, error: null };
  }
}
