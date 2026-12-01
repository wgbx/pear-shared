import { describe, expect, it } from 'vitest';

import { numericSubtractMany } from './index';

describe('numericSubtractMany', () => {
  it('subtracts the rest from the first value', () => {
    expect(numericSubtractMany([100, 20, 5])).toBe(75);
    expect(numericSubtractMany([1, 0.1, 0.2])).toBe(0.7);
  });

  it('returns the value itself for a single-item array', () => {
    expect(numericSubtractMany([42])).toBe(42);
  });

  it('returns 0 for an empty array', () => {
    expect(numericSubtractMany([])).toBe(0);
  });
});
