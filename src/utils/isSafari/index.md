---
title: isSafari
---

# isSafari

SSR-safe: returns `false` when `window` / `navigator` are unavailable.

Check whether the current browser is Safari (excluding Chrome, Firefox, Edge, and other Chromium-based browsers).

```ts
import { isSafari } from '@bosinc/shared';

isSafari(); // true in desktop/mobile Safari
```
