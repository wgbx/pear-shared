---
title: isIPad
---

# isIPad

SSR-safe: returns `false` when `window` / `navigator` are unavailable.

Check whether the current device is an iPad. Includes iPadOS 13+ devices that report as Macintosh in the user agent.

```ts
import { isIPad } from '@bosinc/shared';

isIPad(); // true on iPad
```
