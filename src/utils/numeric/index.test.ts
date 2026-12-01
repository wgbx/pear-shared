import { describe, expect, it } from 'vitest';

import { numericAdd } from '@/utils/numericAdd';
import { numericAddMany } from '@/utils/numericAddMany';
import { numericDivide } from '@/utils/numericDivide';
import { numericFormat } from '@/utils/numericFormat';
import { numericMultiply } from '@/utils/numericMultiply';
import { numericMultiplyMany } from '@/utils/numericMultiplyMany';
import { numericSubtract } from '@/utils/numericSubtract';
import { numericSubtractMany } from '@/utils/numericSubtractMany';
import { numeric } from './index';

describe('numeric', () => {
  it('exposes every helper', () => {
    expect(numeric).toEqual({
      add: numericAdd,
      subtract: numericSubtract,
      multiply: numericMultiply,
      divide: numericDivide,
      format: numericFormat,
      addMany: numericAddMany,
      subtractMany: numericSubtractMany,
      multiplyMany: numericMultiplyMany,
    });
  });
});
