---
title: isBrowser
---

# isBrowser

SSR-safe: returns `false` when `window` / `navigator` are unavailable.

Check whether code is running in a browser environment.

```ts
import { isBrowser } from '@bosinc/shared';

isBrowser(); // true in browser, false in SSR/Node
```
