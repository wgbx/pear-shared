import { describe, expect, it } from 'vitest';

import { numericSubtract } from './index';

describe('numericSubtract', () => {
  it('subtracts numbers and numeric strings', () => {
    expect(numericSubtract(100, 30)).toBe(70);
    expect(numericSubtract('100', '25')).toBe(75);
  });

  it('avoids floating-point drift', () => {
    expect(numericSubtract(0.3, 0.1)).toBe(0.2);
  });
});
