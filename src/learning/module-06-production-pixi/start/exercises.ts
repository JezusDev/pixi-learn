import type { Container, Texture } from 'pixi.js';
export function lesson61LoadPhases(): Promise<readonly Texture[]> { throw new Error('TODO 6.1: common first, lazy later, support cancel'); }
export function lesson62AtlasFrames(atlas: Texture): readonly Texture[] { /* TODO: four frame Textures sharing atlas.source. */ void atlas; return []; }
export function lesson63BackingPixels(cssPixels: number, resolution: number): number { /* TODO. */ void resolution; return cssPixels; }
export function lesson64TextureBytes(width: number, height: number): number { /* TODO width×height×RGBA bytes. */ void width; void height; return 0; }
export function lesson65BatchingExperiment(): string { return 'TODO: shared vs alternating textures; do not invent draw calls'; }
export function lesson66RebuildOrReuse(shapeChanges: boolean): 'rebuild' | 'reuse' { /* TODO explain choice. */ void shapeChanges; return 'rebuild'; }
export function lesson67Cull(objects: readonly Container[]): readonly Container[] { /* TODO viewport bounds. */ void objects; return []; }
export function lesson68FilterCost(): string { return 'TODO: describe offscreen pass'; }
export type PoolItem = { active: boolean; life: number };
export function lesson69Acquire(pool: readonly PoolItem[]): PoolItem | undefined { /* TODO find inactive. */ void pool; return undefined; }
export function lesson610Cleanup(): void { /* TODO symmetric resource ledger. */ }
