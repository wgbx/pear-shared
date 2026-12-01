---
title: UI_SIZE
---

# UI_SIZE

Pear Design shared component size scale. Reused across Button and future UI components.

| Key      | Value    | Figma | Height |
| -------- | -------- | ----- | ------ |
| `LARGE`  | `large`  | L-48  | 48px   |
| `MEDIUM` | `medium` | L-42  | 42px   |
| `SMALL`  | `small`  | M-32  | 32px   |
| `XSMALL` | `xsmall` | S-24  | 24px   |

```ts
import { UI_SIZE, MainButton, BUTTON_APPEARANCE } from '@bosinc/shared';

<MainButton
  appearance={BUTTON_APPEARANCE.GHOST}
  size={UI_SIZE.MEDIUM}
  label="Cancel"
/>;
```

The `UiSize` type is the union of all these values.
