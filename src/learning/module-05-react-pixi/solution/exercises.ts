import { Application, type Container, type Graphics, type Ticker } from 'pixi.js';
import type { AnimationState, BusinessState, GameCommands, UIState } from '../start/exercises';
export async function lesson51Mount(host: HTMLElement): Promise<() => void> { const app = new Application(); await app.init({ width: 720, height: 400 }); host.appendChild(app.canvas); return () => app.destroy(true, { children: true }); }
export function lesson52Cleanup(app: Application, scene: Container, update: (ticker: Ticker) => void): void { app.ticker.remove(update); scene.removeAllListeners(); scene.destroy({ children: true }); app.destroy(true); }
export const business: BusinessState = { gameStatus: 'READY', balance: 1000, prizeId: null };
export const ui: UIState = { isModalOpened: false, isMuted: false };
export const animation: AnimationState = { x: 0, y: 0, rotation: 0, velocityX: 180, particleLife: 1 };
export function lesson55Controller(object: Graphics): GameCommands { return { start: () => { object.rotation = .2; }, showWin: () => { object.tint = '#ffcc66'; }, reset: () => { object.rotation = 0; object.tint = '#ffffff'; } }; }
