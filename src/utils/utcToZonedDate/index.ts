import { utcToZonedTime } from 'date-fns-tz';

import { DEFAULT_TIMEZONE, type TimezoneMapId } from '@/constants';
import { type DateInput, toDate } from '@/utils/toDate';

export interface ZonedDateOptions {
  /** IANA timezone ID. Default: `DEFAULT_TIMEZONE` */
  timeZone?: TimezoneMapId | string;
}

export const DEFAULT_ZONED_DATE_OPTIONS: Required<ZonedDateOptions> = {
  timeZone: DEFAULT_TIMEZONE,
};

/**
 * Convert a UTC date to a `Date` representing local time in the target timezone.
 *
 * @param value - UTC date input
 * @param options - Timezone options
 * @returns Zoned `Date`, or `null` when input is invalid
 *
 * @example
 * ```ts
 * import { utcToZonedDate, TIMEZONE_MAP } from '@bosinc/shared';
 *
 * utcToZonedDate('2025-03-09T14:30:00Z')
 * utcToZonedDate('2025-03-09T14:30:00Z', { timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES })
 * ```
 */
export function utcToZonedDate(
  value: DateInput,
  options?: ZonedDateOptions,
): Date | null {
  const { timeZone } = {
    ...DEFAULT_ZONED_DATE_OPTIONS,
    ...options,
  };
  const date = toDate(value);

  if (!date) {
    return null;
  }

  return utcToZonedTime(date, timeZone);
}
