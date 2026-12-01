import { format } from 'date-fns';

import { DATE_FORMAT, type DateFormat } from '@/constants';
import { type DateInput, toDate } from '@/utils/toDate';

export interface FormatDateOptions {
  /** date-fns format pattern. Default: `DATE_FORMAT.DATETIME` */
  format?: DateFormat | string;
}

export const DEFAULT_FORMAT_DATE_OPTIONS: Required<FormatDateOptions> = {
  format: DATE_FORMAT.DATETIME,
};

/**
 * Format a date with a date-fns pattern. Returns an empty string for invalid input.
 *
 * @param value - Date value to format
 * @param options - Format options
 * @returns Formatted date string
 *
 * @example
 * ```ts
 * import { DATE_FORMAT, formatDate } from '@bosinc/shared';
 *
 * formatDate('2025-03-09') // uses DATE_FORMAT.DATETIME
 * formatDate('2025-03-09', { format: DATE_FORMAT.ISO_DATE }) // '2025-03-09'
 * ```
 */
export function formatDate(
  value: DateInput,
  options?: FormatDateOptions,
): string {
  const { format: formatStr } = {
    ...DEFAULT_FORMAT_DATE_OPTIONS,
    ...options,
  };
  const date = toDate(value);

  if (!date) {
    return '';
  }

  return format(date, formatStr);
}
