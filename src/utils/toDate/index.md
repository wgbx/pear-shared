---
title: toDate
---

# toDate

Normalize input into a valid `Date`, or `null` when invalid.

| Param | Description | Type                       | Required |
| ----- | ----------- | -------------------------- | -------- |
| value | Date input  | `Date \| number \| string` | `✅`     |

**Returns:** `Date | null`

```ts
import { toDate } from '@bosinc/shared';

toDate('2025-03-09'); // Date
toDate('invalid'); // null
```
