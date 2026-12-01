---
title: formatDate
---

# formatDate

See [`DATE_FORMAT`](/constants/date-format), [`TIMEZONE_MAP`](/constants/timezone-map), and [`DEFAULT_TIMEZONE`](/constants/default-timezone).

Format a date with a date-fns pattern. Returns `''` for invalid input.

| Param          | Description      | Type                       | Required | Default                |
| -------------- | ---------------- | -------------------------- | -------- | ---------------------- |
| value          | Date to format   | `Date \| number \| string` | `✅`     | `-`                    |
| options        | Format options   | `{ format?: string }`      | `-`      | `DATE_FORMAT.DATETIME` |
| options.format | date-fns pattern | `string`                   | `-`      | `DATE_FORMAT.DATETIME` |

**Returns:** `string`

```ts
import { DATE_FORMAT, formatDate } from '@bosinc/shared';

formatDate('2025-03-09T14:30:00'); // default DATETIME
formatDate('2025-03-09', { format: DATE_FORMAT.MONTH_DAY_YEAR });
```
