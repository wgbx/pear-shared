---
title: utcToZonedDate
---

# utcToZonedDate

See [Constants](/constants) for `DATE_FORMAT`, `TIMEZONE_MAP`, and `DEFAULT_TIMEZONE`.

Convert a UTC date to a `Date` in the target timezone. Requires `date-fns-tz`.

| Param            | Description    | Type                       | Required | Default                            |
| ---------------- | -------------- | -------------------------- | -------- | ---------------------------------- |
| value            | UTC date input | `Date \| number \| string` | `✅`     | `-`                                |
| options          | Options        | `object`                   | `-`      | `-`                                |
| options.timeZone | IANA timezone  | `string`                   | `-`      | `TIMEZONE_MAP.AMERICA_LOS_ANGELES` |

**Returns:** `Date | null`

```ts
import { utcToZonedDate } from '@bosinc/shared';

utcToZonedDate('2025-03-09T14:30:00Z'); // default America/Los_Angeles
```
