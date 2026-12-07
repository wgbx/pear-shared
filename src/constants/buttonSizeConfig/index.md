---
title: BUTTON_SIZE_CONFIG
---

# BUTTON_SIZE_CONFIG

Layout and typography values for each `BUTTON_SIZE_TOKEN`, typed as `Record<ButtonSizeToken, ButtonSizeConfig>`.

| Field        | `l48`    | `l42`      | `m32`      | `s24`     |
| ------------ | -------- | ---------- | ---------- | --------- |
| height       | 48       | 42         | 32         | 24        |
| paddingX     | 40       | 24         | 12         | 8         |
| paddingY     | 12       | -          | 4          | 4         |
| borderRadius | 1.5      | 1.25       | 1          | 0.75      |
| gap          | 8        | 8          | 4          | 4         |
| iconSize     | `1.5rem` | `1.25rem`  | `1rem`     | `1rem`    |
| fontSize     | `1rem`   | `0.875rem` | `0.875rem` | `0.75rem` |
| fontWeight   | 600      | 700        | 600        | 600       |
| loadingSize  | 20       | 18         | 16         | 14        |

`iconSize` and `fontSize` are rem strings (not numbers) so they scale with the user's browser font size. `loadingSize` stays in pixels because it feeds MUI `CircularProgress`.

`paddingY` is optional in `ButtonSizeConfig`; `l42` does not set it.

```ts
import { BUTTON_SIZE_CONFIG, BUTTON_SIZE_TOKEN } from '@bosinc/shared';

BUTTON_SIZE_CONFIG[BUTTON_SIZE_TOKEN.M32].height; // 32
```
