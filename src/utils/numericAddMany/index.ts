import currency from 'currency.js';

/**
 * Batch addition: sum all values
 *
 * @param values - Array of numbers to add
 * @returns Sum of all values
 *
 * @example
 * ```ts
 * numericAddMany([1, 2, 3, 4])           // 10
 * numericAddMany([100, 50, 25])         // 175
 * numericAddMany(['10.5', '20.3'])      // 30.80
 * ```
 */
export function numericAddMany(values: (number | string)[]): number {
  return values.reduce(
    (sum: number, value) => currency(sum).add(value).value,
    0,
  );
}
