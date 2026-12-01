import currency from 'currency.js';

/**
 * Division: a ÷ b
 *
 * @param a - Dividend
 * @param b - Divisor
 * @param opts - Currency.js options (default: 2 decimal places)
 * @returns Quotient of a and b
 *
 * @example
 * ```ts
 * numericDivide(100, 4)      // 25
 * numericDivide('100', '3')  // 33.33
 *
 * // For percentage calculations, use higher precision
 * numericDivide(33.33, 100)                  // 0.33
 * numericDivide(33.33, 100, { precision: 6 }) // 0.3333
 * ```
 */
export function numericDivide(
  a: number | string,
  b: number | string,
  opts?: currency.Options,
): number {
  return currency(a, opts).divide(b).value;
}
