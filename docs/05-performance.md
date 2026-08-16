# Performance без мифов

Сначала измеряйте frame budget. При 60 FPS на весь кадр теоретически доступно около 16.7 ms, но часть времени нужна браузеру, React, input и compositing.

## Texture memory

Базовая оценка RGBA8:

```text
width × height × 4 bytes
2048 × 2048 × 4 = 16 MiB
```

PNG/JPEG file size не равен GPU memory. Mipmaps, render textures, copies и формат могут изменить итог.

## Batching

```text
display order
   ↓
compatible texture/state/shader/blend
   ↓
batch
   ↓
draw call
```

Количество Sprite не равно количеству draw calls. Filters, masks, blend modes, shader и порядок могут разбить batching. Если renderer не предоставляет надёжный counter, не показывайте выдуманное число; используйте browser/GPU tooling или поддерживаемую instrumentation.

## Graphics

Если меняется только position/rotation/scale, reuse готовой geometry обычно устраняет ненужный rebuild. Если shape действительно меняется, `clear()` и rebuild корректны — вопрос решает профиль конкретной сцены.

## Culling

Culling исключает offscreen render candidates, но bounds checks тоже стоят CPU. `visible`, `renderable`, `cullable` имеют разную семантику; не используйте их как взаимозаменяемые слова.

## Filters и particles

Filter часто означает offscreen texture и дополнительные passes, поэтому важны площадь, resolution и число filtered объектов. Для повторяющихся particle bursts используйте pool: создавайте Sprite заранее, затем активируйте, обновляйте и возвращайте slots.
