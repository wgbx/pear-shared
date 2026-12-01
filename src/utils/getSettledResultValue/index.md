---
title: getSettledResultValue
---

# getSettledResultValue

Extract the fulfilled value from a `PromiseSettledResult`. Returns `undefined` when rejected.

```ts
import { getSettledResultValue } from '@bosinc/shared';

const [user, posts] = await Promise.allSettled([fetchUser(id), fetchPosts(id)]);

const userData = getSettledResultValue(user); // User | undefined
const postsData = getSettledResultValue(posts); // Post[] | undefined
```
