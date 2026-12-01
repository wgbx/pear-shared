---
title: resolveButtonSizeToken
---

# resolveButtonSizeToken

Resolve any value to a `ButtonSizeToken`. A valid `UiSize` maps through `UI_SIZE_TO_BUTTON_TOKEN`; anything else falls back to the token for `UI_SIZE.MEDIUM` (`l42`).

| Param | Description      | Type      | Required | Default |
| ----- | ---------------- | --------- | -------- | ------- |
| size  | Value to resolve | `unknown` | `✅`     | `-`     |

**Returns:** `ButtonSizeToken`

```ts
import { resolveButtonSizeToken } from '@bosinc/shared';

resolveButtonSizeToken('small'); // 'm32'
resolveButtonSizeToken('huge'); // 'l42' (falls back to medium)
```
