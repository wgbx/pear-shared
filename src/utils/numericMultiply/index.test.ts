import { describe, expect, it } from 'vitest';

import { numericMultiply } from './index';

describe('numericMultiply', () => {
  it('multiplies and rounds to 2 decimals by default', () => {
    expect(numericMultiply(100, 0.3)).toBe(30);
    expect(numericMultiply('100', '1.5')).toBe(150);
    expect(numericMultiply(100, 0.1234)).toBe(12.34);
  });

  it('respects a custom precision', () => {
    expect(numericMultiply(1000, 0.123456)).toBe(123.46);
    expect(numericMultiply(1000, 0.123456, { precision: 6 })).toBe(123.456);
  });
});
