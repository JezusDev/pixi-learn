import { Application, Container, Graphics, Text, Sprite, type Texture } from 'pixi.js';

export async function lesson21CreateApplication(host: HTMLElement): Promise<Application> {
  const app = new Application();
  // TODO 2.1: await app.init(), затем добавьте app.canvas в host. Учтите teardown race в React-версии.
  await app.init({
    width: 720,
    height: 480,
    background: '#000'
  });

  host.appendChild(app.canvas);
  return app;
}

export function lesson22Graphics(): Graphics {
  const graphics = new Graphics();
  // TODO 2.2: rect/circle/roundRect + fill.
  // graphics
  //     .rect(100, 100, 200, 100)
  //     .fill('pink')
  //     .circle(360, 140, 50)
  //     .fill('blue')
  //     .roundRect(420, 100, 150, 100, 20)
  //     .fill('green')

  graphics
      .moveTo(50, 200)
      .bezierCurveTo(
          100, 150,
          20, 20,
          250, 200,
          0.5         // Smoothness factor
      )
      .stroke({ width: 4, color: 0x0000ff })

  return graphics;
}

const generateSprite = (texture: Texture) => {
  const sprite = new Sprite(texture);
  sprite.scale.set(0.7);
  sprite.anchor.set(0.5, 0.5)
  sprite.angle = 75
  return sprite;
}

export function lesson23Sprites(texture: Texture): Sprite[] {
  // TODO 2.3: создайте 30 Sprite, не 30 Texture.
  const sprites = Array.from({length: 30}, () => generateSprite(texture))
  sprites.forEach((sprite, i) => {
    const itemsInRow = 10
    const currentRow = Math.trunc(i / itemsInRow) + 1;
    const indexInRow = i < itemsInRow ? i : i - ((currentRow - 1) * itemsInRow)
    const x = 40 * (indexInRow + 1);
    const y = 100 * currentRow;
    sprite.position.set(x,y)
  })
  return sprites;
}

export function lesson24Container(sprites: readonly Sprite[]): Container {
  const container = new Container();
  // TODO 2.4: добавьте sprites как children и меняйте transform parent.
  container.position.set(100, 100)
  container.addChild(...sprites);
  return container;
}

export function lesson25Text(): Text {
  // TODO 2.5: настройте Pixi Text, оставив course controls в DOM.
  return new Text({
    text: 'Я Pixi текст внутри canvas',
    position: { x: 360, y: 200 },
    anchor: 0.5,
    style: { fill: '#ffcc66', fontSize: 28 }
  });
}

export function lesson26SceneGraph(): Container {
  // TODO 2.6: stage-like root → background/game/effects; game → player/particles.
  const stage = new Container({ label: 'stage' });
  const background = new Container({ label: 'background' });
  const game = new Container({ label: 'game' });
  const effects = new Container({ label: 'effects' });
  const player = new Container({ label: 'player' });
  const particles = new Container({ label: 'particles' });
  stage.addChild(background, game, effects);
  game.addChild(player, particles);
  return stage
}
