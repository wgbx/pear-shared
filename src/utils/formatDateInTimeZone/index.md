---
title: formatDateInTimeZone
---

# formatDateInTimeZone

See [`DATE_FORMAT`](/constants/date-format), [`TIMEZONE_MAP`](/constants/timezone-map), and [`DEFAULT_TIMEZONE`](/constants/default-timezone).

Format a date in a specific IANA timezone. Returns `''` for invalid input. Requires `date-fns-tz`.

| Param            | Description      | Type                       | Required | Default                            |
| ---------------- | ---------------- | -------------------------- | -------- | ---------------------------------- |
| value            | Date to format   | `Date \| number \| string` | `✅`     | `-`                                |
| options          | Format options   | `object`                   | `-`      | `-`                                |
| options.format   | date-fns pattern | `string`                   | `-`      | `DATE_FORMAT.DATETIME`             |
| options.timeZone | IANA timezone    | `string`                   | `-`      | `TIMEZONE_MAP.AMERICA_LOS_ANGELES` |

**Returns:** `string`

```ts
import { DATE_FORMAT, formatDateInTimeZone } from '@bosinc/shared';

formatDateInTimeZone('2025-03-09T14:30:00Z'); // default America/Los_Angeles + DATETIME
formatDateInTimeZone('2026-06-10T12:00:00Z', {
  format: DATE_FORMAT.SLASH_DATE_WITH_TZ,
}); // '06/10/2026 (PDT)'
```
