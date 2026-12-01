---
title: isAndroid
---

# isAndroid

SSR-safe: returns `false` when `window` / `navigator` are unavailable.

Check whether the current device is running Android.

```ts
import { isAndroid } from '@bosinc/shared';

isAndroid(); // true on Android phones and tablets
```
