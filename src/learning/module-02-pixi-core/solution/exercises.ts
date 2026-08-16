import { Application, Container, Graphics, Sprite, Text, type Texture } from 'pixi.js';

export async function lesson21CreateApplication(host: HTMLElement): Promise<Application> {
  const app = new Application(); await app.init({ width: 720, height: 400, background: '#10182d' }); host.appendChild(app.canvas); return app;
}
export function lesson22Graphics(): Graphics { return new Graphics().rect(0, 0, 120, 80).fill({ color: '#62d9ff' }).circle(200, 40, 40).fill({ color: '#ffcc66' }); }
export function lesson23Sprites(texture: Texture): Sprite[] { return Array.from({ length: 30 }, (_, index) => { const sprite = new Sprite(texture); sprite.position.set((index % 10) * 55, Math.floor(index / 10) * 55); return sprite; }); }
export function lesson24Container(sprites: readonly Sprite[]): Container { const group = new Container({ label: 'reward-group' }); group.addChild(...sprites); return group; }
export function lesson25Text(): Text { return new Text({ text: 'Pixi Text', style: { fill: '#ffcc66', fontSize: 28 } }); }
export function lesson26SceneGraph(): Container { const root = new Container({ label: 'stage' }); const background = new Container({ label: 'background' }); const game = new Container({ label: 'game' }); game.addChild(new Container({ label: 'player' }), new Container({ label: 'particles' })); root.addChild(background, game, new Container({ label: 'effects' })); return root; }
