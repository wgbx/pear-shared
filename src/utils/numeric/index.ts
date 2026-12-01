import { numericAdd } from '@/utils/numericAdd';
import { numericAddMany } from '@/utils/numericAddMany';
import { numericDivide } from '@/utils/numericDivide';
import { numericFormat } from '@/utils/numericFormat';
import { numericMultiply } from '@/utils/numericMultiply';
import { numericMultiplyMany } from '@/utils/numericMultiplyMany';
import { numericSubtract } from '@/utils/numericSubtract';
import { numericSubtractMany } from '@/utils/numericSubtractMany';

/**
 * Numeric utilities object
 *
 * @example
 * ```ts
 * import { numeric } from '@bosinc/shared';
 *
 * numeric.add(100, 50)      // 150
 * numeric.subtract(100, 30) // 70
 * numeric.addMany([1,2,3])  // 6
 * ```
 */
export const numeric = {
  add: numericAdd,
  subtract: numericSubtract,
  multiply: numericMultiply,
  divide: numericDivide,
  format: numericFormat,
  addMany: numericAddMany,
  subtractMany: numericSubtractMany,
  multiplyMany: numericMultiplyMany,
};
