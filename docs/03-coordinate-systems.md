# Coordinate systems

## Screen coordinates

```text
(0,0) ─────────────→ +X
  |
  |
  ↓
 +Y
```

В Canvas и стандартной Pixi scene origin находится слева сверху. Pointer event `global` даёт координаты в global scene space после mapping canvas.

## Local и global

```text
stage
└── container x=200 y=100
    └── sprite x=50 y=30
```

Без rotation/scale global position выглядит как `(250,130)`, но это лишь частный случай. Общая формула матричная:

```text
world(sprite) = world(container) × local(sprite)
```

Используйте `getGlobalPosition`, `toGlobal` и `toLocal`, а не ручное сложение при сложных transforms.

## Anchor и pivot

- `Sprite.anchor` задаётся нормализованно относительно texture: `0`, `0.5`, `1`.
- `pivot` задаётся в локальных единицах объекта и существует на transform Container.

Anchor удобен для центра/края изображения. Pivot — для произвольной механической оси, включая точку вне изображения.

## Векторы

```text
vector = target - position
magnitude = sqrt(x² + y²)
direction = vector / magnitude
velocity = direction × speed
```

Нулевой magnitude проверяется отдельно. Чтобы объект не перелетел target, frame step ограничивается оставшимся distance.
