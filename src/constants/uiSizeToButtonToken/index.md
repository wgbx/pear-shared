---
title: UI_SIZE_TO_BUTTON_TOKEN
---

# UI_SIZE_TO_BUTTON_TOKEN

Maps each `UI_SIZE` value to a `BUTTON_SIZE_TOKEN`.

| UI size  | Button token |
| -------- | ------------ |
| `large`  | `l48`        |
| `medium` | `l42`        |
| `small`  | `m32`        |
| `xsmall` | `s24`        |

```ts
import { UI_SIZE, UI_SIZE_TO_BUTTON_TOKEN } from '@bosinc/shared';

UI_SIZE_TO_BUTTON_TOKEN[UI_SIZE.SMALL]; // 'm32'
```
