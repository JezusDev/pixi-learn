import { useEffect, useRef, useState } from 'react';
import type { DebugMetric, PlaygroundProps } from '../types';
import { DebugPanel } from '../../shared/debug/DebugPanel';
import { lesson11Draw, lesson12StartLoop, lesson13FrameDependent, lesson14TimeBased, lesson15Update } from './start/exercises';

type FrameStats = {
  fps: number;
  deltaMS: number;
  elapsed: number;
  x: number;
  timestamp: number;
  velocity: number;
};

const INITIAL_STATS: FrameStats = { fps: 0, deltaMS: 0, elapsed: 0, x: 40, timestamp: 0, velocity: 180 };

function prepareCanvas(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio, 2);
  const width = 720;
  const height = 360;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D context is unavailable');
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { context, width, height };
}

function drawBackground(context: CanvasRenderingContext2D, width: number, height: number) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = '#10182d';
  context.fillRect(0, 0, width, height);
  context.strokeStyle = '#263452';
  context.lineWidth = 1;
  for (let x = 0; x <= width; x += 40) {
    context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
  }
  for (let y = 0; y <= height; y += 40) {
    context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
  }
}

export function GraphicsFoundationPlayground({ lessonId, mode }: PlaygroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [limit, setLimit] = useState(60);
  const [stats, setStats] = useState<FrameStats>(INITIAL_STATS);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { context, width, height } = prepareCanvas(canvas);
    let animationFrame = 0;
    let previous = performance.now();
    let lastRendered = previous;
    let lastReport = previous;
    let lastDebugReport = previous;
    let elapsed = 0;
    let frames = 0;
    let fps = 0;
    let x = 40;
    let velocity = 180;

    const renderShapes = () => {
      drawBackground(context, width, height);
      if (mode === 'start') lesson11Draw(context);
      else {
        context.fillStyle = '#62d9ff';
        context.fillRect(72, 72, 150, 82);
        context.beginPath();
        context.arc(330, 113, 42, 0, Math.PI * 2);
        context.fillStyle = '#ffcc66';
        context.fill();
        context.fillStyle = '#9b8cff';
        context.fillRect(430, 65, 52, 96);
        context.fillStyle = '#53e0a1';
        context.fillRect(510, 95, 110, 40);
      }
      context.fillStyle = '#a9b7d0';
      context.font = '14px ui-monospace, monospace';
      context.fillText('origin (0, 0)', 10, 22);
      context.fillText('x →', width - 42, 22);
      context.fillText('y ↓', 10, height - 12);
    };

    if (lessonId === '1.1') {
      renderShapes();
      setStats(INITIAL_STATS);
      return;
    }

    if (lessonId === '1.2' && mode === 'start') {
      drawBackground(context, width, height);
      return lesson12StartLoop(context);
    }

    const model = { x, velocity };

    const frame = (timestamp: number) => {
      animationFrame = requestAnimationFrame(frame);
      const minFrameMS = 1000 / limit;
      if (timestamp - lastRendered < minFrameMS - 0.5) return;

      const deltaMS = Math.min(timestamp - previous, 100);
      previous = timestamp;
      lastRendered = timestamp;
      elapsed += deltaMS;
      frames += 1;

      if (timestamp - lastReport >= 500) {
        fps = (frames * 1000) / (timestamp - lastReport);
        frames = 0;
        lastReport = timestamp;
      }

      if (mode === 'solution') {
        if (lessonId === '1.2' || lessonId === '1.3') x += 5;
        else x += velocity * (deltaMS / 1000);
      } else if (lessonId === '1.3') {
        lesson13FrameDependent(model); x = model.x;
      } else if (lessonId === '1.4') {
        lesson14TimeBased(model, deltaMS); x = model.x; velocity = model.velocity;
      } else if (lessonId === '1.5') {
        lesson15Update(model, deltaMS / 1000); x = model.x;
      }
      if (x > width + 40) { x = -40; model.x = x; }

      // В 1.5 положение меняет update, а Canvas читает его только в render.
      const render = () => {
        drawBackground(context, width, height);
        context.fillStyle = mode === 'start' ? '#596783' : '#62d9ff';
        context.fillRect(x, height / 2 - 24, 48, 48);
        context.fillStyle = '#a9b7d0';
        context.font = '14px ui-monospace, monospace';
        context.fillText(mode === 'start' ? 'START: движение — ваш TODO' : `x = ${x.toFixed(1)}`, 18, 28);
      };
      render();

      if (timestamp - lastDebugReport >= 100) {
        lastDebugReport = timestamp;
        setStats({ fps, deltaMS, elapsed, x, timestamp, velocity });
      }
    };

    animationFrame = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animationFrame);
  }, [lessonId, limit, mode]);

  const metrics: DebugMetric[] = [
    { label: 'FPS', value: stats.fps.toFixed(1) },
    { label: 'timestamp', value: `${stats.timestamp.toFixed(1)} ms` },
    { label: 'delta', value: `${stats.deltaMS.toFixed(2)} ms` },
    { label: 'delta seconds', value: (stats.deltaMS / 1000).toFixed(4) },
    { label: 'elapsed', value: `${(stats.elapsed / 1000).toFixed(2)} s` },
    { label: 'x', value: stats.x.toFixed(1) },
    { label: 'velocity', value: lessonId >= '1.4' ? `${stats.velocity.toFixed(1)} px/s` : '5 px/frame' },
  ];

  return (
    <div>
      {lessonId === '1.3' || lessonId === '1.4' ? (
        <div className="playground-toolbar">
          <span>Frame limiter:</span>
          {[30, 60, 120].map((fps) => (
            <button className={limit === fps ? 'active' : ''} key={fps} onClick={() => setLimit(fps)}>{fps} FPS</button>
          ))}
        </div>
      ) : null}
      <div className="canvas-shell"><canvas ref={canvasRef} aria-label={`Canvas lesson ${lessonId}`} /></div>
      <DebugPanel metrics={metrics} note={lessonId === '1.3' ? 'Переключайте limiter: px/frame меняет физическую скорость.' : undefined} />
    </div>
  );
}
