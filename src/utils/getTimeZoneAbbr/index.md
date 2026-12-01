---
title: getTimeZoneAbbr
---

# getTimeZoneAbbr

Get a short timezone abbreviation for display, e.g. `EDT`, `PDT`.

`date-fns-tz` `zzz` can fall back to `GMT-4` depending on ICU data. This helper prefers a named abbreviation: the `en-US` short name when it is not a GMT offset, otherwise the initials of the long English name (`Eastern Daylight Time` → `EDT`).

| Param    | Description                                 | Type     | Required | Default |
| -------- | ------------------------------------------- | -------- | -------- | ------- |
| date     | Date used to pick daylight or standard time | `Date`   | `✅`     | `-`     |
| timeZone | IANA timezone ID                            | `string` | `✅`     | `-`     |

**Returns:** `string`

```ts
import { getTimeZoneAbbr, TIMEZONE_MAP } from '@bosinc/shared';

const summer = new Date('2026-07-01T12:00:00Z');
const winter = new Date('2026-01-15T12:00:00Z');

getTimeZoneAbbr(summer, TIMEZONE_MAP.AMERICA_LOS_ANGELES); // 'PDT'
getTimeZoneAbbr(winter, TIMEZONE_MAP.AMERICA_LOS_ANGELES); // 'PST'
getTimeZoneAbbr(summer, TIMEZONE_MAP.AMERICA_NEW_YORK); // 'EDT'
getTimeZoneAbbr(summer, 'UTC'); // 'UTC'
```
