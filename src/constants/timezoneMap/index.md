---
title: TIMEZONE_MAP
---

# TIMEZONE_MAP

Common IANA timezone identifiers for the date formatters and converters (`formatDateInTimeZone`, `utcToZonedDate`, `zonedToUtc`).

| Property              | IANA ID               | Region / notes             |
| --------------------- | --------------------- | -------------------------- |
| `UTC`                 | `UTC`                 | Coordinated Universal Time |
| `AMERICA_LOS_ANGELES` | `America/Los_Angeles` | US Pacific (PST/PDT)       |
| `AMERICA_NEW_YORK`    | `America/New_York`    | US Eastern (EST/EDT)       |
| `ASIA_SHANGHAI`       | `Asia/Shanghai`       | China (CST)                |

```ts
import { TIMEZONE_MAP, formatDateTimeDisplay } from '@bosinc/shared';

formatDateTimeDisplay(new Date(), { timeZone: TIMEZONE_MAP.AMERICA_NEW_YORK });
// e.g. 'Aug 25, 2026 5:00PM (EDT)'
```

The `TimezoneMapId` type is the union of all these IANA IDs.
