import { formatInTimeZone } from 'date-fns-tz';

import { DATE_FORMAT, DEFAULT_TIMEZONE, type TimezoneMapId } from '@/constants';
import { getTimeZoneAbbr } from '@/utils/getTimeZoneAbbr';
import { isNil } from '@/utils/isNil';
import { toDate } from '@/utils/toDate';

export type FormatDateTimeDisplayVariant = 'full' | 'short';

export interface FormatDateTimeDisplayOptions {
  /** End datetime. Identical start/end collapses to a single value. */
  end?: Date | null;
  /** IANA timezone ID used for display. Default: `DEFAULT_TIMEZONE` (`TIMEZONE_MAP.AMERICA_LOS_ANGELES`). */
  timeZone?: TimezoneMapId | string;
  /**
   * Display variant. Default: `'full'`.
   * - `'full'`: weekday and year always shown, e.g. `Sat, Oct 24, 2026 7:30 PM PDT`.
   * - `'short'`: no weekday; the year is omitted when it is the current year in
   *   `timeZone`, e.g. `Oct 24, 7:30 PM PDT`.
   */
  variant?: FormatDateTimeDisplayVariant;
  /** Reference time for the `'short'` current-year check. Default: `new Date()`. */
  now?: Date;
}

export const DEFAULT_FORMAT_DATE_TIME_DISPLAY_OPTIONS: Required<
  Pick<FormatDateTimeDisplayOptions, 'timeZone' | 'variant'>
> = {
  timeZone: DEFAULT_TIMEZONE,
  variant: 'full',
};

function formatPart(
  date: Date,
  timeZone: string,
  variant: FormatDateTimeDisplayVariant,
  now: Date,
): string {
  if (variant !== 'short') {
    return formatInTimeZone(
      date,
      timeZone,
      DATE_FORMAT.WEEKDAY_MONTH_DAY_YEAR_TIME,
    );
  }

  const isCurrentYear =
    formatInTimeZone(date, timeZone, 'yyyy') ===
    formatInTimeZone(now, timeZone, 'yyyy');

  return formatInTimeZone(
    date,
    timeZone,
    isCurrentYear
      ? DATE_FORMAT.MONTH_DAY_TIME
      : DATE_FORMAT.MONTH_DAY_YEAR_TIME_12H,
  );
}

/**
 * Format a `Date` for display in the given timezone. Invalid or missing input
 * returns `''`. The timezone abbreviation is appended once, based on the start
 * date.
 *
 * @param value - Start date to format
 * @param options - Display options
 * @returns Formatted display string
 *
 * @example
 * ```ts
 * import { formatDateTimeDisplay, TIMEZONE_MAP } from '@bosinc/shared';
 *
 * formatDateTimeDisplay(new Date('2026-10-24T02:30:00Z'), {
 *   timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
 * })
 * // 'Fri, Oct 23, 2026 7:30 PM PDT'
 *
 * formatDateTimeDisplay(new Date('2026-10-24T02:30:00Z'), {
 *   timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
 *   variant: 'short',
 *   now: new Date('2026-06-01T00:00:00Z'),
 * })
 * // 'Oct 23, 7:30 PM PDT'
 *
 * formatDateTimeDisplay(new Date('2026-10-24T02:30:00Z'), {
 *   end: new Date('2026-10-24T04:30:00Z'),
 *   timeZone: TIMEZONE_MAP.AMERICA_LOS_ANGELES,
 * })
 * // 'Fri, Oct 23, 2026 7:30 PM - Fri, Oct 23, 2026 9:30 PM PDT'
 * ```
 */
export function formatDateTimeDisplay(
  value?: Date | null,
  options?: FormatDateTimeDisplayOptions,
): string {
  if (isNil(value)) {
    return '';
  }

  const {
    end,
    timeZone,
    variant,
    now = new Date(),
  } = {
    ...DEFAULT_FORMAT_DATE_TIME_DISPLAY_OPTIONS,
    ...options,
  };

  const startDate = toDate(value);

  if (!startDate) {
    return '';
  }

  let result = formatPart(startDate, timeZone, variant, now);

  if (!isNil(end)) {
    const endDate = toDate(end);

    if (endDate) {
      const endStr = formatPart(endDate, timeZone, variant, now);

      if (endStr !== result) {
        result = `${result} - ${endStr}`;
      }
    }
  }

  return `${result} ${getTimeZoneAbbr(startDate, timeZone)}`;
}
