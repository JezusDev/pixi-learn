# React ↔ Pixi boundary

React и Pixi решают разные задачи:

```text
React component lifecycle
        ↓ creates/destroys
GameController
        ↓ commands
Pixi Application → Scene → mutable animation objects
```

## Что хранить где

React:

- `gameStatus`, `prizeId`, `balance`;
- modal/mute/navigation;
- доступный DOM UI;
- редкие throttled debug snapshots.

Pixi:

- `x`, `y`, `rotation`, `scale`;
- velocity/acceleration;
- particle life и pool flags;
- frame-local interpolation progress.

State boundary определяется не правилом «React медленный», а ownership и частотой. Если каждую координату каждого Sprite переносить через React state 60 раз/с, reconciliation становится частью real-time loop и связывает независимые системы.

## Lifecycle ledger

```text
mount                         unmount
────────────────             ─────────────────
new Application              abort pending request/load
await init                   remove ticker callbacks
create Scene                 remove event listeners
attach events/ticker         destroy Scene
append canvas                destroy Application/canvas
```

React StrictMode в development специально повторяет lifecycle и помогает обнаружить несимметричный teardown. Async init требует cancelled/destroyed guard.

## Optional declarative binding

`@pixi/react` отображает React tree в Pixi scene graph. Это полезно, когда структура сцены естественно следует props. Binding не отменяет понимание assets, ticker, GPU resources и cleanup. Поэтому он появляется только после imperative lessons.
