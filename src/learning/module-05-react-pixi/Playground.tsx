import { useCallback, useEffect, useRef, useState } from 'react';
import { Application as DeclarativeApplication, extend, useTick } from '@pixi/react';
import { Application, Graphics, type Ticker } from 'pixi.js';
import type { PlaygroundProps } from '../types';
import { PixiHost, type PixiSetupResult } from '../../shared/pixi/PixiHost';

extend({ Graphics });

const lifecycleCounters = { applications: 0, tickerCallbacks: 0, listeners: 0 };

function BoundaryDemo({ lessonId, mode }: PlaygroundProps) {
  const [business, setBusiness] = useState<'READY' | 'PLAYING' | 'WIN'>('READY');
  const [isMuted, setMuted] = useState(false);
  const [balance, setBalance] = useState(1000);
  const controllerRef = useRef<{ start: () => void; showWin: () => void; reset: () => void } | null>(null);
  const businessRef = useRef(business);
  businessRef.current = business;

  const setup = useCallback((app: Application): PixiSetupResult => {
    lifecycleCounters.applications += 1;
    const object = new Graphics().roundRect(-35, -35, 70, 70, 14).fill({ color: '#62d9ff' });
    object.position.set(90, 210); app.stage.addChild(object);
    const onTick = () => {
      if (businessRef.current === 'PLAYING') object.rotation += app.ticker.deltaMS / 700;
      if (businessRef.current === 'WIN') object.scale.set(1 + Math.sin(app.ticker.lastTime / 120) * 0.12);
    };
    if (mode === 'solution') { app.ticker.add(onTick); lifecycleCounters.tickerCallbacks += 1; }
    const onTap = () => setBusiness('PLAYING');
    object.eventMode = 'static'; object.cursor = 'pointer'; object.on('pointertap', onTap); lifecycleCounters.listeners += 1;
    controllerRef.current = {
      start: () => { object.tint = '#ffffff'; setBusiness('PLAYING'); },
      showWin: () => { object.tint = '#ffcc66'; setBusiness('WIN'); },
      reset: () => { object.tint = '#ffffff'; object.rotation = 0; object.scale.set(1); setBusiness('READY'); },
    };
    return {
      cleanup: () => {
        app.ticker.remove(onTick); object.off('pointertap', onTap); controllerRef.current = null;
        lifecycleCounters.applications -= 1;
        if (mode === 'solution') lifecycleCounters.tickerCallbacks -= 1;
        lifecycleCounters.listeners -= 1;
      },
      getMetrics: () => [
        { label: 'applications', value: lifecycleCounters.applications },
        { label: 'ticker callbacks', value: lifecycleCounters.tickerCallbacks },
        { label: 'listeners', value: lifecycleCounters.listeners },
        { label: 'animation x/y', value: `${object.x.toFixed(0)}, ${object.y.toFixed(0)}` },
      ],
    };
  }, [mode]);

  return (
    <div>
      <div className="business-toolbar">
        <button onClick={() => { controllerRef.current?.start(); setBalance((value) => value - 10); }}>game.start()</button>
        <button onClick={() => controllerRef.current?.showWin()}>game.showWin()</button>
        <button onClick={() => controllerRef.current?.reset()}>game.reset()</button>
        <button onClick={() => setMuted((value) => !value)}>{isMuted ? 'Unmute' : 'Mute'}</button>
      </div>
      <div className="state-boundary">
        <span>Business: <strong>{business}</strong></span><span>Balance: {balance}</span><span>UI muted: {String(isMuted)}</span>
        <span>Animation transforms: Pixi objects</span>
      </div>
      <PixiHost setup={setup} ariaLabel={`React Pixi boundary ${lessonId}`} note="Изменения business/UI видны React; rotation и scale живут в Pixi." />
    </div>
  );
}

type MiniPaneProps = { kind: 'wrong' | 'right' };

function MiniPane({ kind }: MiniPaneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<Graphics | null>(null);
  const renders = useRef(0); renders.current += 1;
  const frames = useRef(0);
  const [x, setX] = useState(50);
  const [reportedFrames, setReportedFrames] = useState(0);

  useEffect(() => {
    const host = hostRef.current; if (!host) return;
    const app = new Application(); let cancelled = false; let initialized = false; let onTick: ((ticker: Ticker) => void) | undefined; let report = 0;
    void app.init({ width: 330, height: 230, background: '#10182d', preference: 'webgl' }).then(() => {
      initialized = true;
      if (cancelled) { app.destroy(true); return; }
      host.appendChild(app.canvas);
      const sprite = new Graphics().circle(0, 0, 20).fill({ color: kind === 'wrong' ? '#ff7a90' : '#53e0a1' }); sprite.position.set(50, 120);
      spriteRef.current = sprite; app.stage.addChild(sprite);
      onTick = () => {
        frames.current += 1;
        if (kind === 'wrong') setX((value) => value > 290 ? 40 : value + 2);
        else sprite.x = sprite.x > 290 ? 40 : sprite.x + 2;
      };
      app.ticker.add(onTick);
      report = window.setInterval(() => setReportedFrames(frames.current), 400);
    });
    return () => { cancelled = true; window.clearInterval(report); if (onTick) app.ticker.remove(onTick); if (initialized) app.destroy(true, { children: true }); };
  }, [kind]);

  useEffect(() => { if (kind === 'wrong' && spriteRef.current) spriteRef.current.x = x; }, [kind, x]);

  return (
    <section className={`comparison-pane ${kind}`}>
      <h4>{kind === 'wrong' ? 'WRONG · React state/frame' : 'RIGHT · mutable Sprite/frame'}</h4>
      <div ref={hostRef} className="mini-canvas" />
      <div className="counter-row"><span>React renders: {renders.current}</span><span>Pixi frames: {reportedFrames}</span></div>
    </section>
  );
}

function StateComparison() {
  return <div className="comparison-grid"><MiniPane kind="wrong" /><MiniPane kind="right" /></div>;
}

function DeclarativeDot() {
  const graphicsRef = useRef<Graphics>(null);
  const draw = useCallback((graphics: Graphics) => {
    graphics.clear().circle(0, 0, 28).fill({ color: '#9b8cff' });
  }, []);
  useTick((ticker) => {
    const graphics = graphicsRef.current;
    if (graphics) graphics.rotation += ticker.deltaTime * 0.025;
  });
  return <pixiGraphics ref={graphicsRef} x={360} y={200} draw={draw} />;
}

function DeclarativeDemo({ mode }: Pick<PlaygroundProps, 'mode'>) {
  if (mode === 'start') return <div className="canvas-placeholder">START: зарегистрируйте Graphics через extend и добавьте pixiGraphics</div>;
  return (
    <div className="canvas-shell declarative-canvas">
      <DeclarativeApplication width={720} height={400} background="#10182d">
        <DeclarativeDot />
      </DeclarativeApplication>
      <span className="dom-badge">React tree → @pixi/react reconciler → Pixi scene</span>
    </div>
  );
}

export function ReactPixiPlayground(props: PlaygroundProps) {
  if (props.lessonId === '5.3') return <StateComparison />;
  if (props.lessonId === '5.6') return <DeclarativeDemo mode={props.mode} />;
  return <BoundaryDemo {...props} />;
}
