---
title: zonedToUtc
---

# zonedToUtc

See [`DATE_FORMAT`](/constants/date-format), [`TIMEZONE_MAP`](/constants/timezone-map), and [`DEFAULT_TIMEZONE`](/constants/default-timezone).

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
