import { Container, Sprite, type Texture } from 'pixi.js';
export function buildOrbit(texture: Texture): Container { const planetOrbit = new Container(); const moonOrbit = new Container(); moonOrbit.position.set(140, 0); const moon = new Sprite(texture); moon.anchor.set(0.5); moon.position.set(55, 0); moonOrbit.addChild(moon); planetOrbit.addChild(moonOrbit); return planetOrbit; }
