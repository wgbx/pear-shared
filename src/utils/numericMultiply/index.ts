import currency from 'currency.js';

/**
 * Multiplication: a × b
 *
 * @param a - First factor
 * @param b - Second factor
 * @param opts - Currency.js options (default: 2 decimal places)
 * @returns Product of a and b
 *
 * @example
 * ```ts
 * numericMultiply(100, 0.3)     // 30
 * numericMultiply('100', '1.5') // 150
 *
 * // For percentage calculations, use higher precision
 * numericMultiply(1000, 0.123456)                   // 123.46
 * numericMultiply(1000, 0.123456, { precision: 6 }) // 123.456
 * ```
 */
export function numericMultiply(
  a: number | string,
  b: number | string,
  opts?: currency.Options,
): number {
  return currency(a, opts).multiply(b).value;
}
