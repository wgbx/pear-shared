---
title: DEFAULT_TIMEZONE
---

# DEFAULT_TIMEZONE

Default business timezone: `'America/Los_Angeles'` (US Pacific). Equivalent to `TIMEZONE_MAP.AMERICA_LOS_ANGELES`.

Used as the default `timeZone` for `formatDateInTimeZone`, `formatDateTimeDisplay`, `utcToZonedDate`, and `zonedToUtc`.

```ts
import { DEFAULT_TIMEZONE, formatDateInTimeZone } from '@bosinc/shared';

formatDateInTimeZone(new Date(), { timeZone: DEFAULT_TIMEZONE });
// Uses America/Los_Angeles when timeZone is omitted
```
