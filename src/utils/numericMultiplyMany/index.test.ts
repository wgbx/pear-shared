import { describe, expect, it } from 'vitest';

import { numericMultiplyMany } from './index';

describe('numericMultiplyMany', () => {
  it('multiplies all values', () => {
    expect(numericMultiplyMany([2, 3, 4])).toBe(24);
    expect(numericMultiplyMany([100, 0.5, 0.1])).toBe(5);
    expect(numericMultiplyMany(['1.5', '2'])).toBe(3);
  });

  it('rounds only the final product to 2 decimals', () => {
    expect(numericMultiplyMany([0.004, 1000])).toBe(4);
    expect(numericMultiplyMany([1000, 0.004])).toBe(4);
    expect(numericMultiplyMany([10, 0.333, 3])).toBe(9.99);
    expect(numericMultiplyMany([0.1, 3])).toBe(0.3);
  });

  it('returns 0 for an empty array', () => {
    expect(numericMultiplyMany([])).toBe(0);
  });
});
