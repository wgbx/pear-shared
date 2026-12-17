/**
 * Common date-fns format patterns.
 */
export const DATE_FORMAT = {
  /** `Mar 09, 2025` */
  MONTH_DAY_YEAR: 'MMM dd, yyyy',
  /** `Sep 22, 2026 6:00PM` */
  MONTH_DAY_YEAR_TIME: 'MMM dd, yyyy h:mma',
  /** `Sat, Oct 24, 2026 7:30 PM` */
  WEEKDAY_MONTH_DAY_YEAR_TIME: 'EEE, MMM d, yyyy h:mm a',
  /** `Oct 24, 2026 7:30 PM` */
  MONTH_DAY_YEAR_TIME_12H: 'MMM d, yyyy h:mm a',
  /** `Oct 24, 7:30 PM` */
  MONTH_DAY_TIME: 'MMM d, h:mm a',
  /** `Mar 09 2025` */
  MONTH_DAY_YEAR_NO_COMMA: 'MMM dd yyyy',
  /** `03/09/2025` */
  SLASH_NUMERIC: 'MM/dd/yyyy',
  /** `06/10/2026 (PDT)` — use with `formatDateInTimeZone` */
  SLASH_DATE_WITH_TZ: 'MM/dd/yyyy (zzz)',
  /** `2025-03-09` */
  ISO_DATE: 'yyyy-MM-dd',
  /** `2025-03-09 14:30` */
  DATETIME: 'yyyy-MM-dd HH:mm',
  /** `2025-03-09 14:30:45` */
  DATETIME_SECONDS: 'yyyy-MM-dd HH:mm:ss',
  /** `14:30` */
  TIME: 'HH:mm',
  /** `14:30:45` */
  TIME_SECONDS: 'HH:mm:ss',
} as const;

export type DateFormat = (typeof DATE_FORMAT)[keyof typeof DATE_FORMAT];
