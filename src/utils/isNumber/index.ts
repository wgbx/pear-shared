/**
 * Type guard that checks whether a value is a number.
 *
 * @param value - Value to check
 * @returns True if value is a number
 *
 * @example
 * ```ts
 * isNumber(42)    // true
 * isNumber('42')  // false
 * ```
 */
export function isNumber(value: unknown): value is number {
  return typeof value === 'number';
}
