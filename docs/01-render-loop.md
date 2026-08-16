# Render loop: от браузера до Pixi Ticker

## Что рисует браузер

Упрощённо один визуальный кадр проходит так:

```text
JavaScript tasks
      ↓
requestAnimationFrame callbacks
      ↓
style → layout → paint
      ↓
compositing / GPU
      ↓
display refresh
```

Порядок деталей может оптимизироваться браузером, но mental model полезна: `requestAnimationFrame` даёт приложению возможность обновить визуальное состояние перед кадром. Он не обещает 60 вызовов в секунду. 60 Hz — частота обновления типичного дисплея; 120/144 Hz, занятый main thread, power saving и background throttling дают другой FPS.

`setInterval(fn, 16)` измеряет timer delay, а не готовность browser rendering cycle. Callback может накопить задержку и выполняться в неподходящий момент. Для визуального цикла базовый primitive — rAF.

## Delta time

Ошибка:

```ts
x += 5; // px/frame
```

При 30 FPS это около 150 px/s, при 120 FPS — 600 px/s. Time-based вариант сохраняет единицы:

```ts
const deltaSeconds = Math.min(timestamp - previousTimestamp, 100) / 1000;
x += velocityPixelsPerSecond * deltaSeconds;
```

Clamp защищает простую симуляцию от огромного шага после breakpoint/background pause. Более сложная physics может использовать fixed timestep и accumulator.

## Update и render

```text
rAF(timestamp)
   ↓
calculate delta
   ↓
update(model, delta)   ← что произошло
   ↓
render(model)          ← как это выглядит
   ↓
request next frame
```

Pixi Ticker вызывает наши updates и renderer. Pixi автоматизирует traversal/render scene graph, но не принимает domain-решения за приложение.
