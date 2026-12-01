---
title: Sortable
---

# Sortable

A drag-to-reorder list built on `@dnd-kit/react`. It renders no wrapper element, so layout (list, row, grid) is controlled by the elements you return from `renderItem`.

## Examples

### Basic Usage

The whole row is draggable. Each row has a border and rounded corners.

```tsx
import { useState } from 'react';
import { Sortable } from '@bosinc/shared';
import { Stack } from '@mui/material';

interface Row {
  id: string;
  label: string;
}

export default function BasicExample() {
  const [rows, setRows] = useState<Row[]>([
    { id: 'a', label: 'Posts' },
    { id: 'b', label: 'Mixed' },
    { id: 'c', label: 'Upcoming Events' },
  ]);

  return (
    <Stack sx={{ gap: 1, width: 320 }}>
      <Sortable
        items={rows}
        getId={(row) => row.id}
        onChange={setRows}
        axis="vertical"
        renderItem={(row, { ref, isDragging }) => (
          <Stack
            ref={ref}
            sx={{
              flexDirection: 'row',
              alignItems: 'center',
              boxSizing: 'border-box',
              height: 56,
              px: 2,
              border: 1,
              borderColor: 'shades.300',
              borderRadius: 1,
              bgcolor: 'background.paper',
              cursor: 'grab',
              opacity: isDragging ? 0.6 : 1,
            }}
          >
            {row.label}
          </Stack>
        )}
      />
    </Stack>
  );
}
```

### Drag handle

Attach `handleRef` to a child element so only that element starts a drag. The handle below is an `IconButton` with a mingcute `DotsVerticalLine` icon.

```tsx
import { useState } from 'react';
import { IconButton, Sortable } from '@bosinc/shared';
import { DotsVerticalLine } from '@mingcute/react';
import { Stack } from '@mui/material';

export default function HandleExample() {
  const [rows, setRows] = useState([
    { id: 'a', label: 'Posts' },
    { id: 'b', label: 'Mixed' },
    { id: 'c', label: 'Upcoming Events' },
  ]);

  return (
    <Stack sx={{ gap: 1, width: 320 }}>
      <Sortable
        items={rows}
        getId={(row) => row.id}
        onChange={setRows}
        axis="vertical"
        renderItem={(row, { ref, handleRef, isDragging }) => (
          <Stack
            ref={ref}
            sx={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxSizing: 'border-box',
              height: 56,
              px: 2,
              border: 1,
              borderColor: 'shades.300',
              borderRadius: 1,
              bgcolor: 'background.paper',
              opacity: isDragging ? 0.6 : 1,
            }}
          >
            {row.label}
            <IconButton
              ref={handleRef}
              icon={<DotsVerticalLine />}
              label="Drag to reorder"
              sx={{ bgcolor: 'shades.100', cursor: 'grab' }}
            />
          </Stack>
        )}
      />
    </Stack>
  );
}
```

## API

### SortableProps

| Parameter   | Description                                           | Type                                                   | Required | Default |
| ----------- | ----------------------------------------------------- | ------------------------------------------------------ | -------- | ------- |
| items       | The ordered list of items                             | T[]                                                    | ✅       | -       |
| getId       | Returns the unique, stable id of an item              | (item: T) => string \| number                          | ✅       | -       |
| onChange    | Called with the reordered list after a completed drag | (items: T[]) => void                                   | ✅       | -       |
| renderItem  | Renders one item; attach `ref` to its root element    | (item: T, props: SortableItemRenderProps) => ReactNode | ✅       | -       |
| disabled    | Disables dragging and dropping for every item         | boolean                                                | -        | false   |
| axis        | Restricts movement to one axis                        | 'vertical' \| 'horizontal'                             | -        | -       |
| onDragStart | Called when a drag starts                             | () => void                                             | -        | -       |
| onDragEnd   | Called when a drag ends, including cancelled drags    | (info: { canceled: boolean }) => void                  | -        | -       |

### SortableItemRenderProps

| Parameter  | Description                                            | Type    |
| ---------- | ------------------------------------------------------ | ------- |
| ref        | Attach to the element that moves and accepts drops     | Ref     |
| handleRef  | Attach to a child element to use it as the drag handle | Ref     |
| index      | Current index of the item                              | number  |
| isDragging | Whether this item is being dragged                     | boolean |
| isDropping | Whether the drop animation is playing                  | boolean |

## Notes

- `@dnd-kit/react`, `@dnd-kit/dom` and `@dnd-kit/abstract` are peer dependencies and are pinned to `0.5.3`. The library is still 0.x, so upgrade deliberately.
- Mouse drags start after moving 8px; touch drags start after a 200ms press.
