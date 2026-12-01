---
title: formatDateTimeDisplay
---

# formatDateTimeDisplay

See [`DATE_FORMAT`](/constants/date-format), [`TIMEZONE_MAP`](/constants/timezone-map), and [`DEFAULT_TIMEZONE`](/constants/default-timezone).

Format a `Date` for display in a given timezone. Invalid or missing input returns `''`.

| Param            | Description                                          | Type     | Required | Default                            |
| ---------------- | ---------------------------------------------------- | -------- | -------- | ---------------------------------- |
| value            | Start date                                           | `Date`   | `-`      | `-`                                |
| options          | Display options                                      | `object` | `-`      | `-`                                |
| options.end      | End date; identical start/end collapses to one value | `Date`   | `-`      | `-`                                |
| options.timeZone | IANA timezone used for display                       | `string` | `-`      | `TIMEZONE_MAP.AMERICA_LOS_ANGELES` |

**Returns:** `string`

```ts
import { formatDateTimeDisplay, TIMEZONE_MAP } from '@bosinc/shared';

formatDateTimeDisplay(new Date('2026-09-22T18:00:00Z'), {
  timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
});
// 'Sep 22, 2026 11:00AM (PDT)'

formatDateTimeDisplay(new Date('2026-09-22T18:00:00Z'), {
  end: new Date('2026-09-22T20:00:00Z'),
  timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
});
// 'Sep 22, 2026 11:00AM - Sep 22, 2026 1:00PM (PDT)'
```
