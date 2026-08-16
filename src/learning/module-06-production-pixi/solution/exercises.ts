import { Rectangle, Texture } from 'pixi.js';
import type { PoolItem } from '../start/exercises';
export function lesson62AtlasFrames(atlas: Texture): readonly Texture[] { return [0, 1, 2, 3].map((index) => new Texture({ source: atlas.source, frame: new Rectangle((index % 2) * 64, Math.floor(index / 2) * 64, 64, 64) })); }
export function lesson63BackingPixels(cssPixels: number, resolution: number): number { return cssPixels * resolution; }
export function lesson64TextureBytes(width: number, height: number): number { return width * height * 4; }
export function lesson66RebuildOrReuse(shapeChanges: boolean): 'rebuild' | 'reuse' { return shapeChanges ? 'rebuild' : 'reuse'; }
export function lesson69Acquire(pool: readonly PoolItem[]): PoolItem | undefined { return pool.find((item) => !item.active); }
export const batchingConclusion = 'Draw calls require renderer instrumentation; object count is not a draw-call counter.';
export const filterConclusion = 'A filter commonly renders to an offscreen target and applies one or more shader passes.';
