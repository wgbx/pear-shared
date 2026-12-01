import currency from 'currency.js';

/**
 * Addition: a + b
 *
 * @param a - First number
 * @param b - Second number to add
 * @returns Sum of a and b
 *
 * @example
 * ```ts
 * numericAdd(100, 50)        // 150
 * numericAdd('99.99', '0.01') // 100
 * ```
 */
export function numericAdd(a: number | string, b: number | string): number {
  return currency(a).add(b).value;
}
