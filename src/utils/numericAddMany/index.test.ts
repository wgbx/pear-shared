import { describe, expect, it } from 'vitest';

import { numericAddMany } from './index';

describe('numericAddMany', () => {
  it('sums all values', () => {
    expect(numericAddMany([1, 2, 3, 4])).toBe(10);
    expect(numericAddMany(['10.5', '20.3'])).toBe(30.8);
    expect(numericAddMany([0.1, 0.2, 0.3])).toBe(0.6);
  });

  it('returns 0 for an empty array', () => {
    expect(numericAddMany([])).toBe(0);
  });
});
