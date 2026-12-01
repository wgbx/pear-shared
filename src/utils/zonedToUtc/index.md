---
title: zonedToUtc
---

# zonedToUtc

See [Constants](/constants) for `DATE_FORMAT`, `TIMEZONE_MAP`, and `DEFAULT_TIMEZONE`.

Convert a date interpreted in a timezone to UTC. Requires `date-fns-tz`.

| Param            | Description   | Type                       | Required | Default                            |
| ---------------- | ------------- | -------------------------- | -------- | ---------------------------------- |
| value            | Local date    | `Date \| number \| string` | `✅`     | `-`                                |
| options          | Options       | `object`                   | `-`      | `-`                                |
| options.timeZone | IANA timezone | `string`                   | `-`      | `TIMEZONE_MAP.AMERICA_LOS_ANGELES` |

**Returns:** `Date | null`

```ts
import { TIMEZONE_MAP, zonedToUtc } from '@bosinc/shared';

zonedToUtc('2025-03-09 14:30');
zonedToUtc('2025-03-09 14:30', { timeZone: TIMEZONE_MAP.ASIA_SHANGHAI });
```
