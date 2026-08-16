# COURSE PLAN — PixiJS Learning Lab

Курс строится по принципу «сначала проблема — затем инструмент». Каждый урок имеет START с TODO, минимум две подсказки, отдельное SOLUTION, acceptance criteria и работающий reference playground. START никогда не импортирует solution.

## Формат урока

1. Прочитать краткую теорию и mental model.
2. Открыть соответствующий файл в `start/` и выполнить TODO.
3. Свериться с acceptance criteria и интерактивным playground.
4. Открывать hints по одному.
5. Только после попытки изучить `solution/` и explanation.

## Module 1 — Graphics Foundation

Результат: понимать retained DOM против immediate-mode Canvas, браузерный кадр, rAF, FPS, delta time и разделение update/render. PixiJS не используется.

| Урок | Фокус | Ожидаемый результат |
| --- | --- | --- |
| 1.1 Canvas | `<canvas>`, 2D context, x/y | Нарисовать прямоугольник, круг и несколько объектов |
| 1.2 requestAnimationFrame | timestamp, браузерный кадр, FPS | Запустить отменяемый animation loop и двигать квадрат |
| 1.3 Frame-dependent movement | `x += 5`, limiter 30/60/120 | Увидеть изменение скорости при разном FPS |
| 1.4 Delta Time | `distance = speed × time` | Сделать скорость независимой от частоты кадров |
| 1.5 Mini Game Loop | input/update/render | Разнести изменение модели и её отрисовку |

Challenge: bouncing ball с delta time, границами и паузой. После модуля — 7 вопросов.

## Module 2 — Pixi Core

Результат: понимать, как Pixi строит renderer, canvas, stage, ticker и scene graph поверх GPU API.

| Урок | Фокус | Ожидаемый результат |
| --- | --- | --- |
| 2.1 Application | async init, renderer, stage, screen, ticker | Создать и корректно уничтожить Application |
| 2.2 Graphics | GPU-friendly drawing API | Повторить фигуры Module 1 через Graphics |
| 2.3 Texture + Sprite | ресурс против экземпляра | Создать 30 Sprite из одной Texture |
| 2.4 Container | иерархия | Двигать группу через transform родителя |
| 2.5 Text | Pixi Text против DOM UI | Оставить course UI в DOM, label сцены — в canvas |
| 2.6 Scene Graph | ownership/debug tree | Построить и прочитать дерево сцены |

Challenge: карточка награды из Container, Sprite, Graphics и Text. После модуля — 7 вопросов.

## Module 3 — Scene Mathematics

Результат: уверенно работать с координатами и трансформациями без «подбора магических чисел».

| Урок | Фокус | Ожидаемый результат |
| --- | --- | --- |
| 3.1 Coordinate System | origin, X/Y, pointer | Показать координаты pointer на сетке |
| 3.2 Local vs Global | `toGlobal`/`toLocal` | Сопоставить local и global position |
| 3.3 Anchor | нормализованная точка Sprite | Сравнить вращение вокруг 0 и 0.5 |
| 3.4 Pivot | pivot в локальных единицах | Интерактивно отличить pivot от anchor |
| 3.5 Transform hierarchy | position/rotation/scale | Получить итоговый global transform во вложенной сцене |
| 3.6 Vector basics | magnitude, normalize, distance | Направить объект к pointer с постоянной скоростью |

Challenge: orbit hierarchy «планета–спутник» с debug transforms. После модуля — 8 вопросов.

## Module 4 — Real-Time Logic

Результат: строить time-based механику и управлять большим числом mutable объектов без React state.

| Урок | Фокус | Ожидаемый результат |
| --- | --- | --- |
| 4.1 Pixi Ticker | rAF → ticker → update → render | Подключить и удалить ticker callback |
| 4.2 Velocity | двумерная скорость | Обновлять x/y через elapsedMS |
| 4.3 Acceleration | gravity → velocity → position | Реализовать падение и отскок |
| 4.4 Coin Rain | reuse, одна texture, 30–100 sprite | Создать дождь из пула 60 монет |
| 4.5 Interaction | pointer events/hit testing | Обработать down/up/move/over/out/tap |
| 4.6 Easing | mapping progress | Сравнить linear/in/out/in-out рядом |
| 4.7 Interpolation | lerp и progress | Двигаться от start к target детерминированно |

Challenge: draggable slingshot с velocity и easing возврата. После модуля — 8 вопросов.

## Module 5 — React + Pixi

Результат: провести явную границу между декларативным UI и императивным real-time миром.

| Урок | Фокус | Ожидаемый результат |
| --- | --- | --- |
| 5.1 Imperative Pixi | React ref → canvas | Создать Application в effect с race-safe cleanup |
| 5.2 Lifecycle | mount/init/load/attach и обратный teardown | Не накапливать apps, callbacks и listeners |
| 5.3 React vs mutable | WRONG и RIGHT | Увидеть render count против frame count |
| 5.4 State boundary | business/UI/animation state | Хранить status/balance в React, transforms в Pixi |
| 5.5 Commands | React → controller → scene | Управлять `start/showWin/reset`, а не sprites |
| 5.6 Declarative binding | официальный `@pixi/react` | Понять цену и пользу abstraction после native lifecycle |

Challenge: мини-виджет reward reveal с controller API и чистым unmount. После модуля — 8 вопросов.

## Module 6 — Production Pixi

Результат: осознанно работать с ресурсами, экранами, памятью, batching и lifecycle.

| Урок | Фокус | Ожидаемый результат |
| --- | --- | --- |
| 6.1 Assets | manifest/cache/lazy loading | Пройти LOADING → common → ready → lazy |
| 6.2 Spritesheet | atlas frames | Использовать кадры одной atlas source |
| 6.3 Responsive canvas | CSS size/resolution/DPR | Пережить desktop/mobile/window resize |
| 6.4 Texture Memory | `w × h × 4` | Оценить несжатую RGBA память и не путать её с PNG |
| 6.5 Batching | state/texture/geometry и draw calls | Провести честный визуальный эксперимент без fake counter |
| 6.6 Graphics performance | reuse против rebuild | Сравнить стратегии по реальному frame-time sample |
| 6.7 Culling | visible/renderable/cullable | Уменьшить работу для offscreen объектов |
| 6.8 Filters | дополнительные render passes | Применить blur/grayscale и понимать стоимость |
| 6.9 Particles | pooled win burst | Повторно использовать particles без churn на кадре |
| 6.10 Cleanup | stress mount/unmount | Доказать возврат собственных counters к baseline |

Challenge: адаптивный celebration overlay с atlas, pool, pause и teardown. После модуля — 10 вопросов.

## Module 7 — Betting Project: Prize Wheel

Результат: спроектировать production-подобную frontend-механику, где server-authoritative result отделён от визуализации.

| Урок | Фокус | Ожидаемый результат |
| --- | --- | --- |
| 7.1 Domain + machine | явные состояния/transitions | LOADING → READY → REQUESTING → SPINNING → SHOWING → READY, ERROR |
| 7.2 Mock API | AbortSignal, server result | Получить `SpinResult`; Pixi никогда не выбирает приз |
| 7.3 Wheel Scene | sectors, pointer, resize | Построить прозрачную scene без business logic |
| 7.4 Deterministic Animation | acceleration/deceleration/target angle | Точно остановиться на секторе API |
| 7.5 Game Controller | orchestration/commands | Соединить machine, API, scene и animation |
| 7.6 React Feature | UI boundary/error handling | Обработать double click, errors, unmount и resize |

Challenge: добавить историю mock-спинов и режим reduced motion без изменения server-authoritative правила. После модуля — 10 вопросов.

## Архитектурные инварианты

- React владеет навигацией курса, progress, business/UI state и accessibility.
- Pixi владеет scene graph и быстро меняющимися transforms/particle state.
- Каждый listener/ticker/request имеет симметричный cleanup или abort.
- Mock API выбирает приз; animation получает готовый `prizeId`.
- Metrics показывают только измеряемые значения. Draw calls не симулируются.
- В Modules 1–5 Pixi API виден непосредственно; abstraction появляется только в controller и asset lifecycle.

## Definition of Done

- Все 46 уроков перечислены в UI и имеют theory/task/criteria/hints/solution explanation.
- В каждом модуле есть self-check и Challenge с отдельным solution.
- Module 1 не импортирует PixiJS.
- Все START-файлы содержат осмысленные TODO и не импортируют solution.
- Финальный wheel детерминированно визуализирует mock API result.
- `npm run typecheck`, `npm run lint`, `npm run build` проходят без ошибок.
