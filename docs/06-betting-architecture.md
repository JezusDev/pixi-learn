# Betting frontend architecture: Prize Wheel

Это учебная механика без реального выигрыша. Главное production-подобное правило: frontend animation не выбирает result.

```text
user SPIN
   ↓
React UI
   ↓ command
GameController ──→ Mock API
   │                 ↓ SpinResult { prizeId, value }
   │←────────────────┘
   ↓
State Machine: REQUESTING_RESULT → SPINNING
   ↓
WheelAnimation(target prize)
   ↓
SHOWING_RESULT → React result UI
```

## State machine

```text
LOADING → READY → REQUESTING_RESULT → SPINNING → SHOWING_RESULT → READY
   └──────────── async failures ───────────────────────────────→ ERROR
ERROR → READY (retry)
```

UI отключает SPIN для удобства, controller повторно проверяет `status === READY` как invariant. Это закрывает double click и программные повторные вызовы.

## Target rotation

Сектор 0 нарисован центром под верхним pointer. Для `N` секторов:

```text
sectorAngle = 2π / N
normalizedTarget(i) = modulo(-i × sectorAngle, 2π)
forwardCorrection = modulo(normalizedTarget - currentNormalized, 2π)
target = current + extraTurns × 2π + forwardCorrection
```

Animation интерполирует от captured start к target через ease-in-out: сначала скорость растёт, затем падает. На последнем кадре rotation явно присваивается target.

## Error/lifecycle scenarios

- API error: machine → ERROR, затем Retry → READY.
- Double click / click during animation: controller guard игнорирует не-READY call.
- Unmount during request: AbortController отменяет request; destroyed guard запрещает publish.
- Unmount during animation: ticker callback удаляется, pending animation завершается cancellation.
- Resize during spin: Scene меняет radius/center, но сохраняет `wheel.rotation`, result и target.

## Границы

- React: status/result/error и DOM controls/modal.
- API: выбор `SpinResult`.
- Machine: допустимые временные состояния.
- Controller: orchestration и lifecycle.
- Scene: Pixi objects/layout.
- Animation: время и deterministic rotation.
- Math helpers: pure/testable angle calculation.
