import { describe, expect, it } from 'vitest';

import { numericMultiply } from '@/utils/numericMultiply';
import { numericDivide } from './index';

describe('numericDivide', () => {
  it('divides and rounds to 2 decimals by default', () => {
    expect(numericDivide(100, 4)).toBe(25);
    expect(numericDivide('100', '3')).toBe(33.33);
  });

  it('respects a custom precision', () => {
    expect(numericDivide(33.33, 100)).toBe(0.33);
    expect(numericDivide(33.33, 100, { precision: 6 })).toBe(0.3333);
  });

  it('keeps precision through a percentage calculation', () => {
    expect(numericMultiply(1000, numericDivide(1, 3))).toBe(330);

    const rate = numericDivide(1, 3, { precision: 6 });
    const commission = numericMultiply(1000, rate, { precision: 6 });

    expect(rate).toBe(0.333333);
    expect(commission).toBe(333.333);
    expect(numericMultiply(commission, 1)).toBe(333.33);
  });
});
