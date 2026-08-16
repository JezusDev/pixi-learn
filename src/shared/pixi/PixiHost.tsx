import { useEffect, useRef, useState } from 'react';
import { Application, type Container } from 'pixi.js';
import type { DebugMetric } from '../../learning/types';
import { DebugPanel } from '../debug/DebugPanel';

export type PixiSetupResult = {
  cleanup?: () => void;
  getMetrics?: () => readonly DebugMetric[];
};

export type PixiSetup = (app: Application) => PixiSetupResult | void;

type PixiHostProps = {
  setup: PixiSetup;
  ariaLabel: string;
  note?: string | undefined;
  overlay?: React.ReactNode | undefined;
};

function countSceneObjects(node: Container): number {
  return 1 + node.children.reduce((sum, child) => sum + countSceneObjects(child), 0);
}

export function PixiHost({ setup, ariaLabel, note, overlay }: PixiHostProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<readonly DebugMetric[]>([]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const app = new Application();
    let cancelled = false;
    let initialized = false;
    let setupResult: PixiSetupResult | undefined;
    let reportTimer: number | undefined;

    void app.init({
      width: 720,
      height: 400,
      background: '#10182d',
      antialias: true,
      autoDensity: true,
      resolution: Math.min(window.devicePixelRatio, 2),
      preference: 'webgl',
    }).then(() => {
      initialized = true;
      if (cancelled) {
        app.destroy(true, { children: true, texture: true, textureSource: true });
        return;
      }
      app.canvas.setAttribute('aria-label', ariaLabel);
      host.appendChild(app.canvas);
      setupResult = setup(app) ?? undefined;
      reportTimer = window.setInterval(() => {
        const rendererName = app.renderer.type === 1 ? 'WebGL' : 'WebGPU';
        setMetrics([
          { label: 'FPS', value: app.ticker.FPS.toFixed(1) },
          { label: 'delta', value: `${app.ticker.elapsedMS.toFixed(2)} ms` },
          { label: 'objects', value: countSceneObjects(app.stage) },
          { label: 'renderer', value: rendererName },
          { label: 'canvas', value: `${app.screen.width}×${app.screen.height}` },
          ...(setupResult?.getMetrics?.() ?? []),
        ]);
      }, 180);
    }).catch((error: unknown) => {
      if (!cancelled) setMetrics([{ label: 'renderer error', value: error instanceof Error ? error.message : 'Unknown initialization error' }]);
    });

    return () => {
      cancelled = true;
      if (reportTimer !== undefined) window.clearInterval(reportTimer);
      setupResult?.cleanup?.();
      if (initialized) app.destroy(true, { children: true, texture: true, textureSource: true });
    };
  }, [ariaLabel, setup]);

  return (
    <div>
      <div className="canvas-shell pixi-host" ref={hostRef}>{overlay}</div>
      <DebugPanel metrics={metrics} note={note} />
    </div>
  );
}
