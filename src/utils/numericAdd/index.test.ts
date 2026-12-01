import { describe, expect, it } from 'vitest';

import { numericAdd } from './index';

describe('numericAdd', () => {
  it('adds numbers and numeric strings', () => {
    expect(numericAdd(100, 50)).toBe(150);
    expect(numericAdd('99.99', '0.01')).toBe(100);
  });

  it('avoids floating-point drift', () => {
    expect(numericAdd(0.1, 0.2)).toBe(0.3);
  });
});
