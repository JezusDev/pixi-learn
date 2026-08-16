import { useCallback } from 'react';
import { Container, Graphics, Sprite, Text, type Application, type FederatedPointerEvent } from 'pixi.js';
import type { PlaygroundProps } from '../types';
import { normalize } from '../../shared/math/math';
import { PixiHost, type PixiSetupResult } from '../../shared/pixi/PixiHost';

function drawGrid(app: Application) {
  const grid = new Graphics();
  grid.label = 'coordinate-grid';
  for (let x = 0; x <= 720; x += 40) grid.moveTo(x, 0).lineTo(x, 400).stroke({ color: '#25334f', width: 1 });
  for (let y = 0; y <= 400; y += 40) grid.moveTo(0, y).lineTo(720, y).stroke({ color: '#25334f', width: 1 });
  grid.moveTo(0, 0).lineTo(120, 0).stroke({ color: '#62d9ff', width: 3 });
  grid.moveTo(0, 0).lineTo(0, 120).stroke({ color: '#ffcc66', width: 3 });
  app.stage.addChild(grid);
}

function makeMarker(app: Application) {
  const source = new Graphics().roundRect(0, 0, 90, 58, 10).fill({ color: '#9b8cff' })
    .circle(14, 14, 6).fill({ color: '#ffcc66' });
  const texture = app.renderer.generateTexture(source);
  source.destroy();
  const sprite = new Sprite(texture);
  sprite.label = 'marker-sprite';
  return sprite;
}

function setupLesson(app: Application, lessonId: PlaygroundProps['lessonId'], solved: boolean): PixiSetupResult {
  drawGrid(app);
  const label = new Text({ text: solved ? `SOLUTION · ${lessonId}` : 'START · добавьте transform logic', style: { fill: '#d7e1f4', fontSize: 14, fontFamily: 'monospace' } });
  label.position.set(16, 16); app.stage.addChild(label);
  if (!solved) return {};

  app.stage.eventMode = 'static';
  app.stage.hitArea = app.screen;
  let pointerX = 0;
  let pointerY = 0;
  let localX = 0;
  let localY = 0;
  let globalX = 0;
  let globalY = 0;
  let rotation = 0;

  const pointer = new Graphics().circle(0, 0, 8).fill({ color: '#ffcc66' });
  const coordinateText = new Text({ text: '', style: { fill: '#ffcc66', fontSize: 16, fontFamily: 'monospace' } });
  const onPointerMove = (event: FederatedPointerEvent) => {
    pointerX = event.global.x; pointerY = event.global.y;
    pointer.position.copyFrom(event.global);
    coordinateText.text = `x ${pointerX.toFixed(0)} · y ${pointerY.toFixed(0)}`;
    coordinateText.position.set(Math.min(pointerX + 12, 590), Math.min(pointerY + 12, 365));
  };
  app.stage.on('pointermove', onPointerMove);

  if (lessonId === '3.1') {
    app.stage.addChild(pointer, coordinateText);
  } else if (lessonId === '3.2') {
    const parent = new Container(); parent.label = 'container'; parent.position.set(200, 100);
    const box = new Graphics().rect(0, 0, 300, 180).fill({ color: '#20304f', alpha: 0.5 }).stroke({ color: '#62d9ff', width: 2 });
    const sprite = makeMarker(app); sprite.position.set(50, 30);
    const localOrigin = new Graphics().circle(0, 0, 6).fill({ color: '#62d9ff' });
    parent.addChild(box, localOrigin, sprite); app.stage.addChild(parent);
    const onTick = () => {
      parent.x = 200 + Math.sin(app.ticker.lastTime / 900) * 90;
      const global = sprite.getGlobalPosition();
      localX = sprite.x; localY = sprite.y; globalX = global.x; globalY = global.y;
    };
    app.ticker.add(onTick);
    return { cleanup: () => { app.stage.off('pointermove', onPointerMove); app.ticker.remove(onTick); }, getMetrics: () => [
      { label: 'local', value: `${localX.toFixed(0)}, ${localY.toFixed(0)}` },
      { label: 'global', value: `${globalX.toFixed(0)}, ${globalY.toFixed(0)}` },
      { label: 'container x', value: parent.x.toFixed(1) },
    ] };
  } else if (lessonId === '3.3') {
    const zero = makeMarker(app); zero.position.set(235, 205); zero.anchor.set(0);
    const center = makeMarker(app); center.position.set(500, 205); center.anchor.set(0.5);
    const textA = new Text({ text: 'anchor = 0', style: { fill: '#d7e1f4', fontSize: 18 } }); textA.position.set(180, 300);
    const textB = new Text({ text: 'anchor = 0.5', style: { fill: '#d7e1f4', fontSize: 18 } }); textB.position.set(430, 300);
    app.stage.addChild(zero, center, textA, textB);
    const onTick = () => { rotation += app.ticker.deltaMS / 900; zero.rotation = rotation; center.rotation = rotation; };
    app.ticker.add(onTick);
    return { cleanup: () => { app.stage.off('pointermove', onPointerMove); app.ticker.remove(onTick); }, getMetrics: () => [{ label: 'rotation', value: rotation.toFixed(2) }] };
  } else if (lessonId === '3.4') {
    const anchorSprite = makeMarker(app); anchorSprite.anchor.set(0.5); anchorSprite.position.set(220, 200);
    const pivotGroup = new Container(); pivotGroup.position.set(500, 200); pivotGroup.pivot.set(70, 0);
    const pivotSprite = makeMarker(app); pivotSprite.position.set(70, 0); pivotGroup.addChild(pivotSprite);
    const axisA = new Graphics().circle(220, 200, 5).fill({ color: '#ffcc66' });
    const axisB = new Graphics().circle(500, 200, 5).fill({ color: '#ffcc66' });
    app.stage.addChild(anchorSprite, pivotGroup, axisA, axisB);
    const onTick = () => { rotation += app.ticker.deltaMS / 900; anchorSprite.rotation = rotation; pivotGroup.rotation = rotation; };
    app.ticker.add(onTick);
    return { cleanup: () => { app.stage.off('pointermove', onPointerMove); app.ticker.remove(onTick); }, getMetrics: () => [
      { label: 'anchor', value: '0.5 normalized' }, { label: 'pivot', value: '70, 0 local px' },
    ] };
  } else if (lessonId === '3.5') {
    const a = new Container(); a.label = 'container-A'; a.position.set(360, 200);
    const aShape = new Graphics().circle(0, 0, 105).stroke({ color: '#62d9ff', width: 2 });
    const b = new Container(); b.label = 'container-B'; b.position.set(105, 0); b.scale.set(0.8);
    const bShape = new Graphics().circle(0, 0, 52).stroke({ color: '#ffcc66', width: 2 });
    const sprite = makeMarker(app); sprite.anchor.set(0.5); sprite.position.set(52, 0);
    b.addChild(bShape, sprite); a.addChild(aShape, b); app.stage.addChild(a);
    const onTick = () => {
      rotation += app.ticker.deltaMS / 1800; a.rotation = rotation; b.rotation = rotation * 1.8;
      const global = sprite.getGlobalPosition(); globalX = global.x; globalY = global.y;
    };
    app.ticker.add(onTick);
    return { cleanup: () => { app.stage.off('pointermove', onPointerMove); app.ticker.remove(onTick); }, getMetrics: () => [
      { label: 'A rotation', value: a.rotation.toFixed(2) }, { label: 'B rotation', value: b.rotation.toFixed(2) },
      { label: 'sprite global', value: `${globalX.toFixed(1)}, ${globalY.toFixed(1)}` },
    ] };
  } else {
    const mover = new Graphics().circle(0, 0, 18).fill({ color: '#62d9ff' }); mover.position.set(360, 200);
    const vectorLine = new Graphics(); app.stage.addChild(vectorLine, mover, pointer, coordinateText);
    const onTick = () => {
      const vector = { x: pointerX - mover.x, y: pointerY - mover.y };
      const direction = normalize(vector);
      const distance = Math.hypot(vector.x, vector.y);
      const step = Math.min(distance, 130 * app.ticker.deltaMS / 1000);
      mover.x += direction.x * step; mover.y += direction.y * step;
      vectorLine.clear().moveTo(mover.x, mover.y).lineTo(pointerX, pointerY).stroke({ color: '#9b8cff', width: 2 });
      globalX = distance; globalY = Math.atan2(vector.y, vector.x);
    };
    app.ticker.add(onTick);
    return { cleanup: () => { app.stage.off('pointermove', onPointerMove); app.ticker.remove(onTick); }, getMetrics: () => [
      { label: 'magnitude', value: globalX.toFixed(1) }, { label: 'direction', value: `${globalY.toFixed(2)} rad` },
    ] };
  }

  return { cleanup: () => app.stage.off('pointermove', onPointerMove), getMetrics: () => [
    { label: 'pointer x/y', value: `${pointerX.toFixed(0)}, ${pointerY.toFixed(0)}` },
  ] };
}

export function SceneMathematicsPlayground({ lessonId, mode }: PlaygroundProps) {
  const solved = mode === 'solution';
  const setup = useCallback((app: Application) => setupLesson(app, lessonId, solved), [lessonId, solved]);
  return <PixiHost setup={setup} ariaLabel={`Scene mathematics lesson ${lessonId}`} />;
}
