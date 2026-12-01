---
title: isUiSize
---

# isUiSize

Type guard that checks whether a value is one of `UI_SIZES`.

| Param | Description    | Type      | Required | Default |
| ----- | -------------- | --------- | -------- | ------- |
| size  | Value to check | `unknown` | `✅`     | `-`     |

**Returns:** `size is UiSize`

```ts
import { isUiSize } from '@bosinc/shared';

isUiSize('small'); // true
isUiSize('huge'); // false
isUiSize(42); // false
```
