import currency from 'currency.js';

/**
 * Subtraction: a - b
 *
 * @param a - Minuend
 * @param b - Subtrahend
 * @returns Difference of a and b
 *
 * @example
 * ```ts
 * numericSubtract(100, 30)     // 70
 * numericSubtract('100', '25') // 75
 * ```
 */
export function numericSubtract(
  a: number | string,
  b: number | string,
): number {
  return currency(a).subtract(b).value;
}
