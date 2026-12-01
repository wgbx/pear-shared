---
title: isIOS
---

# isIOS

SSR-safe: returns `false` when `window` / `navigator` are unavailable.

Check whether the current device is running iOS (iPhone, iPod, or iPad).

```ts
import { isIOS } from '@bosinc/shared';

isIOS(); // true on iPhone, iPod, or iPad
```
