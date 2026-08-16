# Scene graph

Scene graph — дерево объектов, которое одновременно задаёт порядок, transforms и ownership.

```text
stage
├── background
├── game (x=200, rotation=.1)
│   ├── player (local x=50)
│   └── particles
└── effects
```

`Container` группирует children. Transform ребёнка локален относительно parent, а его world transform — композиция всех предков. Поэтому перемещение `game` переносит и `player`, и `particles` без циклов ручного обновления.

`Graphics`, `Sprite`, `Text` и `Container` — узлы scene graph. `Texture` узлом не является: это ресурс/region, которым пользуются Sprite.

## Ownership

У дерева должен быть понятный владелец. Если controller создаёт `WheelScene`, он же вызывает `scene.destroy()`. Удаление parent должно учитывать lifetime children и ресурсов. Shared texture нельзя бездумно уничтожать вместе с одним Sprite, если она нужна другим сценам.

## Debug tree

Используйте `label` и рекурсивный просмотр `children`. Debug tree должен читаться из реальной сцены, а не вручную дублировать структуру — иначе две модели неизбежно разойдутся.
