import { Assets, type Texture } from 'pixi.js';

export const assetAliases = {
  commonCoin: 'learning-common-coin',
  lazyStar: 'learning-lazy-star',
} as const;

let initialized = false;

export class CourseAssetLoader {
  async init(): Promise<void> {
    if (initialized) return;
    Assets.add({ alias: assetAliases.commonCoin, src: '/assets/coin.svg' });
    Assets.add({ alias: assetAliases.lazyStar, src: '/assets/star.svg' });
    initialized = true;
  }

  async loadCommon(): Promise<Texture> {
    await this.init();
    return Assets.load<Texture>(assetAliases.commonCoin);
  }

  async loadLazyGameAssets(): Promise<Texture> {
    await this.init();
    return Assets.load<Texture>(assetAliases.lazyStar);
  }

  isCached(alias: string): boolean {
    return Assets.cache.has(alias);
  }
}

export const courseAssetLoader = new CourseAssetLoader();
