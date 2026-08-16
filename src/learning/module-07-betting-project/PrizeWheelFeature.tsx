import { useEffect, useRef, useState } from 'react';
import { Application } from 'pixi.js';
import type { GameSnapshot } from './domain/types';
import { initialGameSnapshot } from './state/gameMachine';
import { MockSpinApi } from './api/mockSpinApi';
import { GameController } from './game/GameController';
import { WheelAnimation } from './game/WheelAnimation';
import { WheelScene } from './game/WheelScene';

type PrizeWheelFeatureProps = { startMode: boolean };

export function PrizeWheelFeature({ startMode }: PrizeWheelFeatureProps) {
  const hostRef = useRef<HTMLDivElement>(null); const controllerRef = useRef<GameController | null>(null);
  const appRef = useRef<Application | null>(null);
  const [snapshot, setSnapshot] = useState<GameSnapshot>(initialGameSnapshot); const [narrow, setNarrow] = useState(false);
  const [metrics, setMetrics] = useState({ fps: 0, delta: 0, rotation: 0 });

  useEffect(() => {
    const host = hostRef.current; if (!host) return;
    const app = new Application(); let cancelled = false; let controller: GameController | undefined; let timer = 0;
    setSnapshot(initialGameSnapshot);
    void app.init({ width: 720, height: 460, background: '#10182d', antialias: true, resolution: Math.min(devicePixelRatio, 2), autoDensity: true, preference: 'webgl' }).then(() => {
      if (cancelled) { app.destroy(true); return; }
      host.appendChild(app.canvas); appRef.current = app;
      const scene = new WheelScene(app); const animation = new WheelAnimation(scene.wheel, app.ticker); const api = new MockSpinApi();
      controller = new GameController(api, scene, animation, setSnapshot); controllerRef.current = controller;
      if (!startMode) controller.ready();
      timer = window.setInterval(() => setMetrics({ fps: app.ticker.FPS, delta: app.ticker.elapsedMS, rotation: scene.wheel.rotation }), 180);
    }).catch((error: unknown) => {
      if (!cancelled) setSnapshot({ status: 'ERROR', result: null, error: error instanceof Error ? error.message : 'Renderer initialization failed' });
    });
    return () => {
      cancelled = true; window.clearInterval(timer); controllerRef.current = null; controller?.destroy();
      if (appRef.current === app) app.destroy(true, { children: true, texture: true, textureSource: true });
      appRef.current = null;
    };
  }, [startMode]);

  const toggleViewport = () => {
    setNarrow((current) => {
      const next = !current; const width = next ? 360 : 720; const height = next ? 500 : 460;
      appRef.current?.renderer.resize(width, height); controllerRef.current?.resize(width, height);
      return next;
    });
  };

  const statusAllowsSpin = snapshot.status === 'READY';
  return (
    <div className="wheel-feature">
      <div className="business-toolbar">
        <button disabled={!statusAllowsSpin} onClick={() => void controllerRef.current?.spin()}>SPIN</button>
        <button onClick={() => controllerRef.current?.failNextRequest()}>Fail next API</button>
        <button onClick={toggleViewport}>{narrow ? 'Desktop viewport' : 'Mobile viewport'}</button>
        {snapshot.status === 'ERROR' ? <button onClick={() => controllerRef.current?.retry()}>Retry</button> : null}
      </div>
      <div className="state-machine-strip"><strong>{snapshot.status}</strong><span>Double click guard: {statusAllowsSpin ? 'open' : 'locked'}</span><span>result source: Mock API</span></div>
      <div ref={hostRef} className={`canvas-shell wheel-canvas ${narrow ? 'narrow' : ''}`}>
        {startMode ? <div className="wheel-start-overlay">START: scene создана, но transition LOADED и spin flow — ваши TODO</div> : null}
      </div>
      <div className="debug-panel"><div className="section-kicker">DEBUG</div><dl>
        <div><dt>FPS</dt><dd>{metrics.fps.toFixed(1)}</dd></div><div><dt>delta</dt><dd>{metrics.delta.toFixed(2)} ms</dd></div>
        <div><dt>rotation</dt><dd>{metrics.rotation.toFixed(4)} rad</dd></div><div><dt>API result</dt><dd>{snapshot.result?.prizeId ?? '—'}</dd></div>
      </dl></div>
      {snapshot.status === 'SHOWING_RESULT' && snapshot.result ? <div className="result-card"><span>Mock result</span><strong>{snapshot.result.value}</strong><button onClick={() => controllerRef.current?.acknowledgeResult()}>Continue</button></div> : null}
      {snapshot.status === 'ERROR' ? <p className="error-banner">{snapshot.error}</p> : null}
    </div>
  );
}
