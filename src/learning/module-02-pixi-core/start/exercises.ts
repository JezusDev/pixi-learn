import { Application, Container, Graphics, Text, type Sprite, type Texture } from 'pixi.js';

export async function lesson21CreateApplication(host: HTMLElement): Promise<Application> {
  const app = new Application();
  // TODO 2.1: await app.init(), затем добавьте app.canvas в host. Учтите teardown race в React-версии.
  await app.init();

  void host;
  return app;
}

export function lesson22Graphics(): Graphics {
  const graphics = new Graphics();
  // TODO 2.2: rect/circle/roundRect + fill.
  return graphics;
}

export function lesson23Sprites(texture: Texture): Sprite[] {
  // TODO 2.3: создайте 30 Sprite, не 30 Texture.
  void texture;
  return [];
}

export function lesson24Container(sprites: readonly Sprite[]): Container {
  const container = new Container();
  // TODO 2.4: добавьте sprites как children и меняйте transform parent.
  void sprites;
  return container;
}

export function lesson25Text(): Text {
  // TODO 2.5: настройте Pixi Text, оставив course controls в DOM.
  return new Text({ text: '' });
}

export function lesson26SceneGraph(): Container {
  // TODO 2.6: stage-like root → background/game/effects; game → player/particles.
  return new Container({ label: 'stage' });
}
