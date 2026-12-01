import currency from 'currency.js';

import { isNil } from '@/utils/isNil';

/**
 * Format as currency with thousand separator. Uses the `$` symbol unless
 * `symbol` is overridden.
 *
 * @param value - Value to format
 * @param opts - Currency.js format options, or a custom format function
 * @returns Formatted currency string
 *
 * @example
 * ```ts
 * numericFormat(1234.56)                           // "$1,234.56"
 * numericFormat(1000)                              // "$1,000.00"
 * numericFormat(-12.5)                             // "-$12.50"
 * numericFormat(1234.56, { symbol: '¥' })          // "¥1,234.56"
 * numericFormat(1234.56, { symbol: '' })           // "1,234.56"
 * numericFormat(1234, { symbol: '¥', precision: 0 }) // "¥1,234"
 * ```
 */
export function numericFormat(
  value: number | string,
  opts?: currency.Options | currency.Format,
): string {
  if (typeof opts === 'function') {
    return currency(value).format(opts);
  }

  // Only `precision` goes to the constructor: custom `decimal`/`separator`
  // there would change how string inputs are parsed.
  const precision = opts?.precision;

  return currency(value, isNil(precision) ? undefined : { precision }).format({
    separator: ',',
    ...opts,
  });
}
