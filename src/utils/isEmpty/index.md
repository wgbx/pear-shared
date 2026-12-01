---
title: isEmpty
---

# isEmpty

Check whether a value is empty (`null`, `undefined`, `''`, `[]`, or `{}`).

> **Note:** `null` and `undefined` are treated as empty. This differs from Ramda's `isEmpty`, which returns `false` for both. Use `isNil` when you only need to check for missing values without treating `''`, `[]`, or `{}` as empty.

```ts
import { isEmpty } from '@bosinc/shared';

isEmpty(null); // true
isEmpty(undefined); // true
isEmpty(''); // true
isEmpty([]); // true
isEmpty({}); // true
isEmpty(0); // false
```
