---
title: BUTTON_SIZE_CONFIG
---

# BUTTON_SIZE_CONFIG

Layout and typography values for each `BUTTON_SIZE_TOKEN`, typed as `Record<ButtonSizeToken, ButtonSizeConfig>`.

| Field        | `l48` | `l42` | `m32` | `s24` |
| ------------ | ----- | ----- | ----- | ----- |
| height       | 48    | 42    | 32    | 24    |
| paddingX     | 40    | 24    | 12    | 8     |
| paddingY     | 12    | -     | 4     | 4     |
| borderRadius | 1.5   | 1.25  | 1     | 0.75  |
| gap          | 8     | 8     | 4     | 4     |
| iconSize     | 24    | 20    | 16    | 16    |
| fontSize     | 16    | 14    | 14    | 12    |
| fontWeight   | 600   | 700   | 600   | 600   |
| loadingSize  | 20    | 18    | 16    | 14    |

`paddingY` is optional in `ButtonSizeConfig`; `l42` does not set it.

```ts
import { BUTTON_SIZE_CONFIG, BUTTON_SIZE_TOKEN } from '@bosinc/shared';

BUTTON_SIZE_CONFIG[BUTTON_SIZE_TOKEN.M32].height; // 32
```
