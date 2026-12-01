---
title: isObject
---

# isObject

Check whether a value is a plain object (`{}`). Arrays, `null`, and other object-like values return `false`.

```ts
import { isObject } from '@bosinc/shared';

isObject({}); // true
isObject({ a: 1 }); // true
isObject([]); // false
isObject(null); // false
isObject(new Date()); // false
```
