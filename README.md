# PixiJS Learning Lab

Интерактивный учебный проект, который ведёт от первого Canvas-вызова до production-подобной React + PixiJS механики Prize Wheel. Это тренажёр, а не галерея готовых эффектов: каждый урок имеет незавершённый START, последовательные HINTS и отдельный SOLUTION.

## Требования

- Node.js 20.19+ или 22.12+ (проект проверен на Node.js 24.13.0);
- npm 10+;
- современный браузер с WebGL2. WebGPU не обязателен: лаборатория явно предпочитает WebGL ради широкой воспроизводимости.

## Установка

```bash
npm install
npm run dev
```

Откройте адрес Vite из терминала, обычно `http://localhost:5173`.

## Как проходить курс

> **НЕ СМОТРИ SOLUTION СРАЗУ.** Увидеть правильный код проще, чем построить правильную mental model.

```text
1. Прочитай theory
2. Запусти START
3. Реши TODO в start/exercises.ts
4. Проверь acceptance criteria
5. Используй hint 1
6. Если не получилось — hint 2
7. Только потом смотри solution
8. Сравни своё решение
9. Объясни себе причину различий
```

START и SOLUTION физически разделены по директориям. Приложение не импортирует solution-код в стартовые упражнения. Кнопка SOLUTION запускает reference behavior и раскрывает объяснение; затем сравните его со своей реализацией. После урока отметьте progress — он сохранится только в `localStorage`.

## Модули

1. **Graphics Foundation** — Canvas 2D, browser frame, rAF, FPS, delta time, update/render. PixiJS не используется.
2. **Pixi Core** — Application, Graphics, Texture/Sprite, Container, Text и scene graph.
3. **Scene Mathematics** — screen/local/global coordinates, anchor, pivot, transform hierarchy и vectors.
4. **Real-Time Logic** — ticker, velocity, acceleration, coin pool, pointer events, easing и interpolation.
5. **React + Pixi** — imperative island, lifecycle, state boundary, commands и отдельный урок `@pixi/react`.
6. **Production Pixi** — assets, atlas, responsive canvas, texture memory, batching, culling, filters, particles и cleanup.
7. **Betting Project** — server-authoritative mock Prize Wheel со state machine, deterministic target и error scenarios.

Полная матрица уроков и outcomes: [docs/COURSE_PLAN.md](docs/COURSE_PLAN.md).

## Как проходить курс с Codex

Откройте корень проекта `Pixi` в WebStorm и выберите агента **Codex** в AI Assistant. Корневой [AGENTS.md](AGENTS.md) читается автоматически при запуске сессии. В терминале тот же файл используется, если запустить `codex` из корня репозитория. После изменения инструкций начните новую сессию. [Документация JetBrains](https://www.jetbrains.com/help/ai-assistant/codex-agent.html#add-instructions), [руководство Codex](https://developers.openai.com/codex/guides/agents-md).

В запросе достаточно указать урок, вопрос и нужный вид помощи. Например:

- «Урок 1.4. Дай первую подсказку по delta time, без решения».
- «Объясни `elapsedMS`, `deltaMS` и `deltaTime` в версии Pixi этого проекта. Покажи расчёт для 30 и 60 FPS и дай ссылку на документацию».
- «Проверь мой START для урока 4.4 по критериям. Покажи, где теряется recycling. Файлы не меняй».
- «Покажи SOLUTION урока 7.4 и объясни вычисление угла для `prizeId = 5`».

Для первой проверки спросите: «Кратко перечисли проектные инструкции и источники, на которые будешь опираться для урока 4.1». В уже открытом чате можно явно попросить: «Прочитай корневой `AGENTS.md` и используй его для ответа». В чате без доступа к репозиторию приложите файл и материалы нужного урока.

## Архитектура проекта

```text
src/
├── app/                         # React course UI
├── learning/
│   ├── course.ts                # curriculum metadata/navigation
│   ├── module-01-.../
│   │   ├── Playground.tsx       # START/reference visual experiment
│   │   ├── start/exercises.ts   # редактировать самостоятельно
│   │   └── solution/            # открывать после попытки
│   └── module-07-betting-project/
│       ├── api/                 # mock server boundary
│       ├── domain/              # Prize, SpinResult, GameStatus
│       ├── state/               # pure state machine
│       ├── game/                # Scene, Animation, Controller, math
│       └── PrizeWheelFeature.tsx # React composition root
├── shared/
│   ├── debug/
│   ├── hooks/
│   ├── math/
│   └── pixi/
└── styles/
```

Общий `PixiHost` решает только повторяющуюся lifecycle-проблему host/init/report/cleanup. Сами учебные scenes используют Pixi API напрямую. Module 7 вводит controller, потому что появляется реальная orchestration между API, machine и animation.

## React vs Pixi state

```text
React                                    Pixi
────────────────────────────             ────────────────────────────
gameStatus, prizeId, balance             x, y, rotation
modal open, mute, navigation             velocity, acceleration
course progress                          particle life / pool slots
редкие debug snapshots                   изменения каждый frame
```

React остаётся источником истины для business/UI state. Pixi владеет transient animation state. Между ними проходит небольшой command API:

```text
React UI → GameController.start()/reset() → Pixi Scene
                 ↑
            Mock API result
```

Координаты 100 particles не копируются в React state каждый кадр. При этом Pixi не определяет выигрыш: `SpinResult` всегда приходит из mock API.

## Где писать код

- Начните с `src/learning/module-01-graphics-foundation/start/exercises.ts`.
- Для каждого следующего модуля редактируйте его `start/exercises.ts`.
- TODO быстро находятся командой `rg TODO src/learning/*/start`.
- Эталон находится в соседнем `solution/exercises.ts`; Challenge — в `solution/challenge.ts`.

## Полезные команды

```bash
npm run dev        # dev server + hot reload
npm run typecheck  # строгий TypeScript без emit
npm run lint       # ESLint
npm run build      # typecheck + production bundle
npm run preview    # локально открыть production build
```

## Документация

- [Render loop](docs/01-render-loop.md)
- [Scene graph](docs/02-scene-graph.md)
- [Coordinate systems](docs/03-coordinate-systems.md)
- [React ↔ Pixi boundary](docs/04-react-pixi-boundary.md)
- [Performance](docs/05-performance.md)
- [Betting architecture](docs/06-betting-architecture.md)

## Версии

- React 19.2.8;
- PixiJS 8.19.0;
- `@pixi/react` 8.0.5 (только lesson 5.6);
- TypeScript 6.0.2 strict;
- Vite 8.2.1.

Версии зафиксированы в `package.json` для воспроизводимости курса.
