---
title: DATE_FORMAT
---

# DATE_FORMAT

Common [date-fns](https://date-fns.org/) format pattern constants. Used by `formatDate`, `formatDateInTimeZone` and `formatDateTimeDisplay`.

| Property                      | Pattern                   | Example                     |
| ----------------------------- | ------------------------- | --------------------------- |
| `MONTH_DAY_YEAR`              | `MMM dd, yyyy`            | `Mar 09, 2025`              |
| `MONTH_DAY_YEAR_TIME`         | `MMM dd, yyyy h:mma`      | `Sep 22, 2026 6:00PM`       |
| `WEEKDAY_MONTH_DAY_YEAR_TIME` | `EEE, MMM d, yyyy h:mm a` | `Sat, Oct 24, 2026 7:30 PM` |
| `MONTH_DAY_YEAR_TIME_12H`     | `MMM d, yyyy h:mm a`      | `Oct 24, 2026 7:30 PM`      |
| `MONTH_DAY_TIME`              | `MMM d, h:mm a`           | `Oct 24, 7:30 PM`           |
| `MONTH_DAY_YEAR_NO_COMMA`     | `MMM dd yyyy`             | `Mar 09 2025`               |
| `SLASH_NUMERIC`               | `MM/dd/yyyy`              | `03/09/2025`                |
| `SLASH_DATE_WITH_TZ`          | `MM/dd/yyyy (zzz)`        | `06/10/2026 (PDT)`          |
| `ISO_DATE`                    | `yyyy-MM-dd`              | `2025-03-09`                |
| `DATETIME`                    | `yyyy-MM-dd HH:mm`        | `2025-03-09 14:30`          |
| `DATETIME_SECONDS`            | `yyyy-MM-dd HH:mm:ss`     | `2025-03-09 14:30:45`       |
| `TIME`                        | `HH:mm`                   | `14:30`                     |
| `TIME_SECONDS`                | `HH:mm:ss`                | `14:30:45`                  |

```ts
import { DATE_FORMAT, formatDate } from '@bosinc/shared';

formatDate('2025-03-09T14:30:00', { format: DATE_FORMAT.DATETIME });
```

The `DateFormat` type is the union of all these patterns.
