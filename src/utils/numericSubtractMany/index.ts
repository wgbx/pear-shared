import currency from 'currency.js';

/**
 * Batch subtraction: subtract all values from first value
 *
 * @param values - Array where first value is minuend, rest are subtrahends
 * @returns Result after subtracting all values
 *
 * @example
 * ```ts
 * numericSubtractMany([100, 20, 5])      // 75 (100 - 20 - 5)
 * numericSubtractMany([1000, 100, 50])   // 850
 * ```
 */
export function numericSubtractMany(values: (number | string)[]): number {
  if (values.length === 0) return 0;
  const [first, ...rest] = values;
  return rest.reduce(
    (result: number, value) => currency(result).subtract(value).value,
    currency(first).value,
  );
}
