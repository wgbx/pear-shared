---
title: isInIframe
---

# isInIframe

SSR-safe: returns `false` when `window` / `navigator` are unavailable.

Check whether the current page is running inside an iframe (including cross-origin iframes).

```ts
import { isInIframe } from '@bosinc/shared';

isInIframe(); // true when embedded in an iframe
```
