---
title: isFunction
---

# isFunction

Check whether a value is a function. Useful as a type guard before invoking an optional callback.

```ts
import { isFunction } from '@bosinc/shared';

isFunction(() => {}); // true
isFunction('foo'); // false

function safeCall(cb?: () => void) {
  if (isFunction(cb)) cb();
}
```
