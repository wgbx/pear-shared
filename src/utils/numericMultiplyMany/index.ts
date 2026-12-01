import currency from 'currency.js';

/** Decimal places kept when parsing inputs for batch multiplication. */
const MULTIPLY_INPUT_PRECISION = 6;

/**
 * Batch multiplication: multiply all values. Only the final product is rounded
 * to 2 decimal places; inputs keep up to 6 decimal places.
 *
 * @param values - Array of numbers to multiply
 * @returns Product of all values
 *
 * @example
 * ```ts
 * numericMultiplyMany([2, 3, 4])         // 24
 * numericMultiplyMany([100, 0.5, 0.1])   // 5
 * numericMultiplyMany([0.004, 1000])     // 4
 * ```
 */
export function numericMultiplyMany(values: (number | string)[]): number {
  if (values.length === 0) return 0;
  const product = values.reduce<number>(
    (result, value) =>
      result * currency(value, { precision: MULTIPLY_INPUT_PRECISION }).value,
    1,
  );
  return currency(product).value;
}
