---
title: isPromiseLike
---

# isPromiseLike

Check whether a value is thenable (promise-like). Also matches native `Promise`.

```ts
import { isPromiseLike } from '@bosinc/shared';

isPromiseLike(Promise.resolve(1)); // true
isPromiseLike({ then: (cb) => cb(1) }); // true
isPromiseLike(42); // false
```

Common use case — handle both sync and async callbacks uniformly:

```ts
import { isPromiseLike } from '@bosinc/shared';

function handleClick(onClick?: () => unknown) {
  if (!onClick) return;
  const result = onClick();
  if (isPromiseLike(result)) {
    result.catch((err) => console.error(err));
  }
}
```
