import { useCallback } from 'react';
import { Container, Graphics, Sprite, Text, type Application, type FederatedPointerEvent, type Texture } from 'pixi.js';
import type { PlaygroundProps } from '../types';
import { easeInCubic, easeInOutCubic, easeOutCubic, lerp } from '../../shared/math/math';
import { PixiHost, type PixiSetupResult } from '../../shared/pixi/PixiHost';

type CoinParticle = {
  sprite: Sprite;
  velocityX: number;
  velocityY: number;
  rotationSpeed: number;
};

function coinTexture(app: Application): Texture {
  const graphics = new Graphics().circle(20, 20, 18).fill({ color: '#ffca4f' })
    .circle(20, 20, 12).stroke({ color: '#b36c0c', width: 3 });
  const texture = app.renderer.generateTexture(graphics);
  graphics.destroy();
  return texture;
}

function solutionSetup(app: Application, lessonId: PlaygroundProps['lessonId']): PixiSetupResult {
  const caption = new Text({ text: `SOLUTION · ${lessonId}`, style: { fill: '#a8f0d1', fontFamily: 'monospace', fontSize: 14 } });
  caption.position.set(16, 16); app.stage.addChild(caption);
  let x = 80; let y = 190; let vx = 180; let vy = -30; let gravity = 0; let elapsed = 0; let eventName = '—';

  if (lessonId === '4.1' || lessonId === '4.2' || lessonId === '4.3') {
    const ball = new Graphics().circle(0, 0, 24).fill({ color: '#62d9ff' }); ball.position.set(x, y); app.stage.addChild(ball);
    if (lessonId === '4.2') vy = 90;
    if (lessonId === '4.3') { x = 360; y = 80; vx = 0; vy = 0; gravity = 520; ball.position.set(x, y); }
    const onTick = () => {
      const deltaSeconds = Math.min(app.ticker.elapsedMS, 50) / 1000;
      vy += gravity * deltaSeconds;
      x += vx * deltaSeconds; y += vy * deltaSeconds;
      if (lessonId === '4.3' && y > 355) { y = 355; vy *= -0.72; }
      else if (x > 695 || x < 25) vx *= -1;
      if (y > 375 || y < 25) vy *= -1;
      ball.position.set(x, y);
    };
    app.ticker.add(onTick);
    return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [
      { label: 'position', value: `${x.toFixed(1)}, ${y.toFixed(1)}` },
      { label: 'velocity', value: `${vx.toFixed(1)}, ${vy.toFixed(1)} px/s` },
      { label: 'gravity', value: `${gravity} px/s²` }, { label: 'ticker callbacks', value: 1 },
    ] };
  }

  if (lessonId === '4.4') {
    const texture = coinTexture(app);
    const particles: CoinParticle[] = Array.from({ length: 60 }, (_, index) => {
      const sprite = new Sprite(texture); sprite.anchor.set(0.5); sprite.scale.set(0.65 + Math.random() * 0.5);
      const particle = { sprite, velocityX: -25 + Math.random() * 50, velocityY: 80 + Math.random() * 180, rotationSpeed: -3 + Math.random() * 6 };
      sprite.position.set(Math.random() * 720, -Math.random() * 500 - index * 4); app.stage.addChild(sprite); return particle;
    });
    const recycle = (particle: CoinParticle) => {
      particle.sprite.x = Math.random() * 720; particle.sprite.y = -30 - Math.random() * 150;
      particle.velocityY = 80 + Math.random() * 180;
    };
    const onTick = () => {
      const dt = Math.min(app.ticker.elapsedMS, 50) / 1000;
      for (const particle of particles) {
        particle.velocityY += 60 * dt;
        particle.sprite.x += particle.velocityX * dt; particle.sprite.y += particle.velocityY * dt;
        particle.sprite.rotation += particle.rotationSpeed * dt;
        if (particle.sprite.y > 430) recycle(particle);
      }
    };
    app.ticker.add(onTick);
    return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [
      { label: 'coins', value: particles.length }, { label: 'textures', value: 1 },
      { label: 'allocation/frame', value: 0 }, { label: 'strategy', value: 'recycle' },
    ] };
  }

  if (lessonId === '4.5') {
    const log = new Text({ text: 'Попробуйте hover, drag и click', style: { fill: '#d7e1f4', fontSize: 18 } }); log.position.set(190, 330);
    const button = new Graphics().roundRect(0, 0, 170, 90, 18).fill({ color: '#9b8cff' }); button.position.set(275, 145);
    button.eventMode = 'static'; button.cursor = 'pointer';
    let dragging = false;
    const setEvent = (name: string) => { eventName = name; log.text = name; };
    const down = () => { dragging = true; setEvent('pointerdown'); };
    const up = () => { dragging = false; setEvent('pointerup'); };
    const over = () => { button.tint = '#c7bcff'; setEvent('pointerover'); };
    const out = () => { button.tint = '#ffffff'; setEvent('pointerout'); };
    const tap = () => setEvent('pointertap');
    const move = (event: FederatedPointerEvent) => { if (dragging) { button.position.set(event.global.x - 85, event.global.y - 45); setEvent('pointermove (drag)'); } };
    button.on('pointerdown', down).on('pointerup', up).on('pointerupoutside', up).on('pointerover', over).on('pointerout', out).on('pointertap', tap).on('globalpointermove', move);
    app.stage.addChild(button, log);
    return { cleanup: () => button.removeAllListeners(), getMetrics: () => [{ label: 'last event', value: eventName }, { label: 'listeners', value: 7 }] };
  }

  if (lessonId === '4.6') {
    const functions = [
      ['linear', (p: number) => p, '#62d9ff'], ['easeIn', easeInCubic, '#ffcc66'],
      ['easeOut', easeOutCubic, '#53e0a1'], ['easeInOut', easeInOutCubic, '#9b8cff'],
    ] as const;
    const objects = functions.map(([name, easing, color], index) => {
      const rowY = 100 + index * 75;
      const path = new Graphics().moveTo(150, rowY).lineTo(650, rowY).stroke({ color: '#354462', width: 2 });
      const dot = new Graphics().circle(0, 0, 15).fill({ color }); dot.position.set(150, rowY);
      const text = new Text({ text: name, style: { fill: '#d7e1f4', fontSize: 16 } }); text.position.set(30, rowY - 12);
      app.stage.addChild(path, dot, text); return { dot, easing };
    });
    const onTick = () => { elapsed = (elapsed + app.ticker.elapsedMS / 2400) % 1; const pingPong = elapsed < 0.5 ? elapsed * 2 : (1 - elapsed) * 2; objects.forEach(({ dot, easing }) => { dot.x = lerp(150, 650, easing(pingPong)); }); };
    app.ticker.add(onTick);
    return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [{ label: 'progress', value: elapsed.toFixed(3) }, { label: 'eased outputs', value: 4 }] };
  }

  const start = 90; const target = 630;
  const path = new Graphics().moveTo(start, 200).lineTo(target, 200).stroke({ color: '#354462', width: 3 });
  const mover = new Graphics().circle(0, 0, 22).fill({ color: '#62d9ff' }); mover.position.set(start, 200);
  app.stage.addChild(path, mover);
  const onTick = () => { elapsed = (elapsed + app.ticker.elapsedMS / 3000) % 1; mover.x = lerp(start, target, elapsed); };
  app.ticker.add(onTick);
  return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [
    { label: 'start / target', value: `${start} / ${target}` }, { label: 'progress', value: elapsed.toFixed(3) }, { label: 'x = lerp', value: mover.x.toFixed(1) },
  ] };
}

function startSetup(app: Application, lessonId: PlaygroundProps['lessonId']): PixiSetupResult {
  const layer = new Container(); layer.label = 'exercise-layer';
  const placeholder = new Graphics().circle(0, 0, 24).fill({ color: '#596783' }); placeholder.position.set(80, 200);
  const label = new Text({ text: `START ${lessonId}: объект готов; update — TODO`, style: { fill: '#9eabc2', fontFamily: 'monospace', fontSize: 16 } }); label.position.set(150, 190);
  layer.addChild(placeholder, label); app.stage.addChild(layer);
  return { getMetrics: () => [{ label: 'ticker callbacks', value: 0 }, { label: 'TODO', value: 'implement update' }] };
}

export function RealTimeLogicPlayground({ lessonId, mode }: PlaygroundProps) {
  const setup = useCallback((app: Application) => mode === 'solution' ? solutionSetup(app, lessonId) : startSetup(app, lessonId), [lessonId, mode]);
  return <PixiHost setup={setup} ariaLabel={`Real-time logic lesson ${lessonId}`} />;
}
