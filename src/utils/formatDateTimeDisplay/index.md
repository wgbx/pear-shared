---
title: formatDateTimeDisplay
---

# formatDateTimeDisplay

See [`DATE_FORMAT`](/constants/date-format), [`TIMEZONE_MAP`](/constants/timezone-map), and [`DEFAULT_TIMEZONE`](/constants/default-timezone).

Format a `Date` for display in a given timezone. Invalid or missing input returns `''`. The timezone abbreviation is appended once, based on the start date.

| Param            | Description                                                                                  | Type                | Required | Default                            |
| ---------------- | -------------------------------------------------------------------------------------------- | ------------------- | -------- | ---------------------------------- |
| value            | Start date                                                                                   | `Date`              | `-`      | `-`                                |
| options          | Display options                                                                              | `object`            | `-`      | `-`                                |
| options.variant  | `full`: weekday and year always shown. `short`: no weekday, year omitted in the current year | `'full' \| 'short'` | `-`      | `'full'`                           |
| options.end      | End date; identical start/end collapses to one value                                         | `Date`              | `-`      | `-`                                |
| options.timeZone | IANA timezone used for display                                                               | `string`            | `-`      | `TIMEZONE_MAP.AMERICA_LOS_ANGELES` |
| options.now      | Reference time for the `short` current-year check                                            | `Date`              | `-`      | `new Date()`                       |

**Returns:** `string`

| Variant | Output                          |
| ------- | ------------------------------- |
| `full`  | `Sat, Oct 24, 2026 7:30 PM PDT` |
| `short` | `Oct 24, 7:30 PM PDT`           |

`short` keeps the year when the date is not in the current year (in `timeZone`), e.g. `Oct 24, 2027 7:30 PM PDT`. Whether there is enough room to omit the year is a layout decision: pick `full` for event pages and `short` for ticket / merch / vendor cards.

```ts
import { formatDateTimeDisplay, TIMEZONE_MAP } from '@bosinc/shared';

const date = new Date('2026-10-25T02:30:00Z');

formatDateTimeDisplay(date, {
  timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
});
// 'Sat, Oct 24, 2026 7:30 PM PDT'

formatDateTimeDisplay(date, {
  timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
  variant: 'short',
  now: new Date('2026-06-01T00:00:00Z'),
});
// 'Oct 24, 7:30 PM PDT'

formatDateTimeDisplay(date, {
  end: new Date('2026-10-25T04:30:00Z'),
  timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
});
// 'Sat, Oct 24, 2026 7:30 PM - Sat, Oct 24, 2026 9:30 PM PDT'
```
