import { useCallback } from 'react';
import { Container, Graphics, Sprite, Text, type Application, type Texture } from 'pixi.js';
import type { PlaygroundProps } from '../types';
import { PixiHost, type PixiSetupResult } from '../../shared/pixi/PixiHost';
import * as startExercises from './start/exercises';

function makeCoinTexture(app: Application): Texture {
  const coin = new Graphics()
    .circle(24, 24, 22).fill({ color: '#ffcc55' })
    .circle(24, 24, 15).stroke({ color: '#b97816', width: 3 })
    .moveTo(24, 13).lineTo(24, 35).stroke({ color: '#b97816', width: 4 });
  const texture = app.renderer.generateTexture(coin);
  coin.destroy();
  return texture;
}

function setupLesson(app: Application, lessonId: PlaygroundProps['lessonId'], solved: boolean): PixiSetupResult {
  const title = new Text({
    text: solved ? `SOLUTION · ${lessonId}` : `START · ${lessonId} · завершите TODO`,
    style: { fill: solved ? '#a8f0d1' : '#8090ad', fontFamily: 'monospace', fontSize: 14 },
  });
  title.position.set(18, 16);
  title.label = 'lesson-label';
  app.stage.label = 'stage';
  app.stage.addChild(title);
  if (!solved) {
    if (lessonId === '2.1') {
      const ready = new Text({ text: 'Application уже init: исследуйте app.renderer/stage/screen/ticker', style: { fill: '#8fa0ba', fontSize: 17 } });
      ready.position.set(85, 185); app.stage.addChild(ready);
    } else if (lessonId === '2.2') app.stage.addChild(startExercises.lesson22Graphics());
    else if (lessonId === '2.3') {
      const exerciseTexture = makeCoinTexture(app); app.stage.addChild(...startExercises.lesson23Sprites(exerciseTexture));
    } else if (lessonId === '2.4') {
      const exerciseTexture = makeCoinTexture(app); const sprites = startExercises.lesson23Sprites(exerciseTexture).slice(0, 3); app.stage.addChild(startExercises.lesson24Container(sprites));
    } else if (lessonId === '2.5') app.stage.addChild(startExercises.lesson25Text());
    else app.stage.addChild(startExercises.lesson26SceneGraph());
    return { getMetrics: () => [{ label: 'START source', value: 'start/exercises.ts' }] };
  }

  let texture: Texture | undefined;
  let rotation = 0;
  const tick = () => { rotation += app.ticker.deltaMS / 1000; };

  if (lessonId === '2.1') {
    const rows = ['Application', '├── Renderer', '├── Canvas', '├── Stage', '└── Ticker'];
    rows.forEach((row, index) => {
      const text = new Text({ text: row, style: { fill: index === 0 ? '#62d9ff' : '#d7e1f4', fontFamily: 'monospace', fontSize: 24 } });
      text.position.set(190, 85 + index * 48);
      app.stage.addChild(text);
    });
  } else if (lessonId === '2.2') {
    const shapes = new Graphics()
      .rect(90, 110, 160, 100).fill({ color: '#62d9ff' })
      .circle(360, 160, 54).fill({ color: '#ffcc66' })
      .roundRect(480, 110, 150, 100, 24).fill({ color: '#9b8cff' });
    shapes.label = 'vector-shapes';
    app.stage.addChild(shapes);
  } else if (lessonId === '2.3') {
    texture = makeCoinTexture(app);
    for (let index = 0; index < 30; index += 1) {
      const sprite = new Sprite(texture);
      sprite.anchor.set(0.5);
      sprite.scale.set(0.7);
      sprite.position.set(65 + (index % 10) * 65, 95 + Math.floor(index / 10) * 88);
      sprite.label = `coin-${index}`;
      app.stage.addChild(sprite);
    }
  } else if (lessonId === '2.4') {
    texture = makeCoinTexture(app);
    const group = new Container();
    group.label = 'moving-container';
    group.position.set(350, 205);
    for (let index = 0; index < 3; index += 1) {
      const sprite = new Sprite(texture);
      sprite.anchor.set(0.5);
      sprite.position.set((index - 1) * 86, 0);
      group.addChild(sprite);
    }
    app.stage.addChild(group);
    const onTick = () => { group.rotation = Math.sin(rotation) * 0.35; tick(); };
    app.ticker.add(onTick);
    return { cleanup: () => app.ticker.remove(onTick), getMetrics: () => [{ label: 'container rotation', value: group.rotation.toFixed(3) }] };
  } else if (lessonId === '2.5') {
    const pixiText = new Text({ text: 'Я — Pixi Text внутри canvas', style: { fill: '#ffcc66', fontSize: 30, fontWeight: 'bold' } });
    pixiText.anchor.set(0.5);
    pixiText.position.set(360, 190);
    app.stage.addChild(pixiText);
  } else {
    texture = makeCoinTexture(app);
    const background = new Graphics().rect(0, 0, 720, 400).fill({ color: '#10182d' });
    background.label = 'background';
    const game = new Container(); game.label = 'game';
    const player = new Sprite(texture); player.label = 'player'; player.position.set(250, 180);
    const particles = new Container(); particles.label = 'particles';
    for (let i = 0; i < 5; i += 1) {
      const particle = new Sprite(texture); particle.scale.set(0.35); particle.position.set(350 + i * 38, 220); particles.addChild(particle);
    }
    const effects = new Container(); effects.label = 'effects';
    game.addChild(player, particles);
    app.stage.addChildAt(background, 0);
    app.stage.addChild(game, effects);
  }

  return { getMetrics: () => [{ label: 'stage children', value: app.stage.children.length }] };
}

export function PixiCorePlayground({ lessonId, mode }: PlaygroundProps) {
  const solved = mode === 'solution';
  const setup = useCallback((app: Application) => setupLesson(app, lessonId, solved), [lessonId, solved]);
  const overlay = lessonId === '2.6' && solved ? (
    <pre className="scene-tree">stage{`\n`}├── background{`\n`}├── game{`\n`}│   ├── player{`\n`}│   └── particles{`\n`}└── effects</pre>
  ) : lessonId === '2.5' ? <span className="dom-badge">Я — React/DOM поверх canvas</span> : undefined;
  return <PixiHost setup={setup} ariaLabel={`Pixi core lesson ${lessonId}`} overlay={overlay} />;
}
