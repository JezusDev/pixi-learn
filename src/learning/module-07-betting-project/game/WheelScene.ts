import { Container, Graphics, Text, type Application } from 'pixi.js';
import { PRIZES } from '../domain/types';

const COLORS = ['#62d9ff', '#9b8cff', '#53e0a1', '#ffcc66', '#ff7a90', '#4fa4ff', '#8ee17f', '#f79ad3'] as const;

export class WheelScene {
  readonly wheel = new Container();
  private readonly sectors = new Graphics();
  private readonly labels: Text[] = [];
  private readonly pointer = new Graphics();
  private readonly hub = new Graphics();

  constructor(private readonly app: Application) {
    this.wheel.label = 'wheel'; this.sectors.label = 'sectors'; this.pointer.label = 'pointer';
    for (const prize of PRIZES) {
      const label = new Text({ text: prize.label, style: { fill: '#10182d', fontSize: 18, fontWeight: 'bold' } });
      label.anchor.set(0.5); this.labels.push(label);
    }
    this.wheel.addChild(this.sectors, ...this.labels, this.hub);
    app.stage.addChild(this.wheel, this.pointer);
    this.resize(app.screen.width, app.screen.height);
  }

  resize(width: number, height: number): void {
    const radius = Math.max(95, Math.min(width, height) * 0.36);
    const centerX = width / 2; const centerY = height / 2 + 12; const sectorAngle = Math.PI * 2 / PRIZES.length;
    this.wheel.position.set(centerX, centerY);
    this.sectors.clear();
    PRIZES.forEach((_, index) => {
      const centerAngle = -Math.PI / 2 + index * sectorAngle;
      this.sectors.moveTo(0, 0).arc(0, 0, radius, centerAngle - sectorAngle / 2, centerAngle + sectorAngle / 2).closePath().fill({ color: COLORS[index] ?? '#ffffff' });
      const label = this.labels[index];
      if (label) label.position.set(Math.cos(centerAngle) * radius * 0.67, Math.sin(centerAngle) * radius * 0.67);
    });
    this.sectors.circle(0, 0, radius).stroke({ color: '#f4f7ff', width: 5 });
    this.hub.clear().circle(0, 0, radius * 0.15).fill({ color: '#10182d' }).stroke({ color: '#f4f7ff', width: 4 });
    this.pointer.clear().poly([centerX - 18, centerY - radius - 18, centerX + 18, centerY - radius - 18, centerX, centerY - radius + 18]).fill({ color: '#ffffff' });
  }

  destroy(): void {
    this.app.stage.removeChild(this.wheel, this.pointer);
    this.wheel.destroy({ children: true }); this.pointer.destroy();
  }
}
