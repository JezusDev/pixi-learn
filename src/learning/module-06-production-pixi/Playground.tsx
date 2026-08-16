import { useCallback, useState } from 'react';
import { BlurFilter, Graphics, Rectangle, Sprite, Text, Texture, type Application } from 'pixi.js';
import type { PlaygroundProps } from '../types';
import { courseAssetLoader } from '../../shared/pixi/AssetLoader';
import { PixiHost, type PixiSetupResult } from '../../shared/pixi/PixiHost';

type PooledParticle = { sprite: Sprite; vx: number; vy: number; life: number };

function createAtlasTextures(): Texture[] {
  const canvas = document.createElement('canvas'); canvas.width = 128; canvas.height = 128;
  const context = canvas.getContext('2d'); if (!context) throw new Error('2D context unavailable');
  const colors = ['#62d9ff', '#ffcc66', '#53e0a1', '#9b8cff'];
  colors.forEach((color, index) => {
    const x = (index % 2) * 64; const y = Math.floor(index / 2) * 64;
    context.fillStyle = color; context.fillRect(x + 4, y + 4, 56, 56);
    context.fillStyle = '#10182d'; context.font = 'bold 24px sans-serif'; context.fillText(String(index + 1), x + 25, y + 40);
  });
  const base = Texture.from(canvas);
  return colors.map((_, index) => new Texture({ source: base.source, frame: new Rectangle((index % 2) * 64, Math.floor(index / 2) * 64, 64, 64) }));
}

function makeTexture(app: Application, color = '#ffcc66') {
  const source = new Graphics().circle(16, 16, 14).fill({ color });
  const texture = app.renderer.generateTexture(source); source.destroy(); return texture;
}

function setupProduction(app: Application, lessonId: PlaygroundProps['lessonId'], solved: boolean): PixiSetupResult {
  const status = new Text({ text: solved ? `SOLUTION · ${lessonId}` : 'START · production TODO', style: { fill: solved ? '#a8f0d1' : '#8b98ae', fontFamily: 'monospace', fontSize: 14 } });
  status.position.set(16, 16); app.stage.addChild(status);
  if (!solved) return { getMetrics: () => [{ label: 'TODO', value: 'implement strategy' }] };
  let updateCost = 0; let active = 0; let cached = false; let sceneState = 'READY';

  if (lessonId === '6.1') {
    sceneState = 'LOADING common'; status.text = sceneState;
    let cancelled = false; let coin: Sprite | undefined; let star: Sprite | undefined;
    void courseAssetLoader.loadCommon().then((texture) => {
      if (cancelled) return;
      coin = new Sprite(texture); coin.anchor.set(0.5); coin.position.set(300, 210); app.stage.addChild(coin);
      sceneState = 'SCENE READY'; status.text = `${sceneState} · lazy loading…`;
      return courseAssetLoader.loadLazyGameAssets();
    }).then((texture) => {
      if (!texture || cancelled) return;
      star = new Sprite(texture); star.anchor.set(0.5); star.position.set(430, 210); app.stage.addChild(star);
      cached = true; sceneState = 'LAZY ASSETS READY'; status.text = sceneState;
    }).catch(() => { sceneState = 'ERROR'; status.text = sceneState; });
    return { cleanup: () => {
      cancelled = true;
      // Assets cache owns these textures. Remove cached sprites before the generic
      // lesson teardown so destroying this scene cannot invalidate the shared cache.
      coin?.removeFromParent(); coin?.destroy(); star?.removeFromParent(); star?.destroy();
    }, getMetrics: () => [
      { label: 'asset state', value: sceneState }, { label: 'common cache', value: courseAssetLoader.isCached('learning-common-coin') ? 'hit' : 'miss' },
      { label: 'lazy ready', value: String(cached) },
    ] };
  }

  if (lessonId === '6.2') {
    const frames = createAtlasTextures();
    for (let index = 0; index < 28; index += 1) {
      const sprite = new Sprite(frames[index % frames.length]); sprite.anchor.set(0.5); sprite.position.set(80 + (index % 7) * 92, 90 + Math.floor(index / 7) * 78); app.stage.addChild(sprite);
    }
    return { getMetrics: () => [{ label: 'atlas sources', value: 1 }, { label: 'frames', value: 4 }, { label: 'sprites', value: 28 }] };
  }

  if (lessonId === '6.3') {
    const safeArea = new Graphics().roundRect(60, 50, 600, 300, 18).fill({ color: '#17243d' }).stroke({ color: '#62d9ff', width: 2 });
    const info = new Text({ text: 'layout space 720×400\nCSS может масштабировать canvas\nresolution сохраняет плотность пикселей', style: { fill: '#d7e1f4', fontSize: 20, align: 'center' } }); info.anchor.set(0.5); info.position.set(360, 200);
    app.stage.addChild(safeArea, info);
    return { getMetrics: () => [
      { label: 'CSS viewport', value: 'responsive container' }, { label: 'render size', value: `${app.renderer.width}×${app.renderer.height}` },
      { label: 'resolution', value: app.renderer.resolution }, { label: 'DPR', value: window.devicePixelRatio.toFixed(2) },
    ] };
  }

  if (lessonId === '6.5') {
    const shared = makeTexture(app); const alternate = makeTexture(app, '#9b8cff');
    for (let index = 0; index < 500; index += 1) {
      const texture = index < 250 ? shared : (index % 2 === 0 ? shared : alternate);
      const sprite = new Sprite(texture); sprite.scale.set(0.38); sprite.position.set(15 + (index % 50) * 14, 60 + Math.floor(index / 50) * 31); app.stage.addChild(sprite);
    }
    return { getMetrics: () => [
      { label: 'sprites', value: 500 }, { label: 'texture sources', value: 2 }, { label: 'draw calls', value: 'не инструментированы' },
      { label: 'lesson', value: 'state changes affect batches' },
    ] };
  }

  if (lessonId === '6.6') {
    const reused = new Graphics().circle(170, 210, 75).fill({ color: '#53e0a1' }); const rebuilt = new Graphics(); app.stage.addChild(reused, rebuilt);
    let phase = 0;
    const onTick = () => {
      const started = performance.now(); phase += app.ticker.deltaMS / 700;
      reused.rotation = phase;
      rebuilt.clear().circle(535, 210, 70 + Math.sin(phase) * 8).fill({ color: '#ff7a90' });
      updateCost = performance.now() - started;
    };
    app.ticker.add(onTick);
    return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [
      { label: 'left', value: 'geometry reused' }, { label: 'right', value: 'clear + rebuild/frame' }, { label: 'last update cost', value: `${updateCost.toFixed(3)} ms` },
      { label: 'warning', value: 'one sample ≠ universal benchmark' },
    ] };
  }

  if (lessonId === '6.7') {
    const texture = makeTexture(app); let inViewport = 0;
    for (let index = 0; index < 300; index += 1) {
      const sprite = new Sprite(texture); sprite.scale.set(0.45); sprite.position.set(-1100 + (index % 30) * 110, -500 + Math.floor(index / 30) * 115);
      sprite.cullable = true; app.stage.addChild(sprite);
      if (sprite.x >= 0 && sprite.x <= 720 && sprite.y >= 0 && sprite.y <= 400) inViewport += 1;
    }
    return { getMetrics: () => [
      { label: 'scene objects', value: 300 }, { label: 'inside viewport', value: inViewport }, { label: 'cullable', value: 'true' },
      { label: 'visible/renderable', value: 'still separate controls' },
    ] };
  }

  if (lessonId === '6.8') {
    const normal = new Graphics().roundRect(110, 120, 180, 160, 24).fill({ color: '#62d9ff' });
    const filtered = new Graphics().roundRect(430, 120, 180, 160, 24).fill({ color: '#9b8cff' }); filtered.filters = [new BlurFilter({ strength: 8 })];
    app.stage.addChild(normal, filtered);
    return { getMetrics: () => [{ label: 'filters', value: 1 }, { label: 'filtered objects', value: 1 }, { label: 'cost model', value: 'extra offscreen pass' }] };
  }

  if (lessonId === '6.9') {
    const texture = makeTexture(app); const particles: PooledParticle[] = Array.from({ length: 100 }, () => {
      const sprite = new Sprite(texture); sprite.anchor.set(0.5); sprite.visible = false; app.stage.addChild(sprite); return { sprite, vx: 0, vy: 0, life: 0 };
    });
    const burst = () => particles.forEach((particle, index) => {
      const angle = (index / particles.length) * Math.PI * 2; const speed = 90 + Math.random() * 250;
      particle.sprite.position.set(360, 210); particle.sprite.visible = true; particle.vx = Math.cos(angle) * speed; particle.vy = Math.sin(angle) * speed; particle.life = 1 + Math.random();
    });
    burst(); let repeat = 0;
    const onTick = () => {
      const dt = Math.min(app.ticker.elapsedMS, 50) / 1000; repeat += dt; active = 0;
      if (repeat > 2.4) { repeat = 0; burst(); }
      particles.forEach((particle) => { if (particle.life <= 0) return; active += 1; particle.life -= dt; particle.vy += 150 * dt; particle.sprite.x += particle.vx * dt; particle.sprite.y += particle.vy * dt; particle.sprite.alpha = Math.max(0, particle.life); if (particle.life <= 0) particle.sprite.visible = false; });
    };
    app.ticker.add(onTick);
    return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [
      { label: 'pool size', value: particles.length }, { label: 'active', value: active }, { label: 'new objects/frame', value: 0 },
    ] };
  }

  const object = new Graphics().circle(360, 200, 70).fill({ color: '#53e0a1' }); app.stage.addChild(object);
  const onTick = () => { object.rotation += app.ticker.deltaMS / 1000; };
  app.ticker.add(onTick);
  return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [
    { label: 'owned ticker callbacks', value: 1 }, { label: 'owned listeners', value: 0 }, { label: 'cleanup symmetry', value: '1 add ↔ 1 remove' },
  ] };
}

function TextureMemoryCalculator() {
  const [width, setWidth] = useState(2048); const [height, setHeight] = useState(2048);
  const bytes = width * height * 4;
  return (
    <div className="calculator-card">
      <h3>RGBA texture memory calculator</h3>
      <div className="input-row"><label>Width <input type="number" min="1" max="8192" value={width} onChange={(event) => setWidth(Number(event.target.value))} /></label><span>×</span><label>Height <input type="number" min="1" max="8192" value={height} onChange={(event) => setHeight(Number(event.target.value))} /></label><span>× 4 bytes</span></div>
      <strong>{(bytes / 1024 / 1024).toFixed(2)} MiB</strong>
      <p>Это приближённая несжатая RGBA-память одного уровня. Размер PNG на диске здесь нерелевантен; mipmaps и копии могут увеличить расход.</p>
    </div>
  );
}

function CleanupStress({ mode }: Pick<PlaygroundProps, 'mode'>) {
  const [mounted, setMounted] = useState(true); const [cycles, setCycles] = useState(0);
  return <div><div className="playground-toolbar"><button onClick={() => { setMounted((value) => !value); setCycles((value) => value + 1); }}>{mounted ? 'Unmount scene' : 'Mount scene'}</button><span>cycles: {cycles}</span></div>{mounted ? <ProductionHost lessonId="6.10" mode={mode} /> : <div className="canvas-placeholder">Scene unmounted · owned handlers should be back at baseline</div>}</div>;
}

function ProductionHost(props: PlaygroundProps) {
  const setup = useCallback((app: Application) => setupProduction(app, props.lessonId, props.mode === 'solution'), [props.lessonId, props.mode]);
  const note = props.lessonId === '6.5' ? 'Точный draw-call counter намеренно не показан: без надёжной renderer instrumentation это было бы выдуманное число.' : undefined;
  return <PixiHost setup={setup} ariaLabel={`Production Pixi lesson ${props.lessonId}`} note={note} />;
}

export function ProductionPixiPlayground(props: PlaygroundProps) {
  if (props.lessonId === '6.4') return <TextureMemoryCalculator />;
  if (props.lessonId === '6.10') return <CleanupStress mode={props.mode} />;
  return <ProductionHost {...props} />;
}
