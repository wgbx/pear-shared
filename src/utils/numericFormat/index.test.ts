import { describe, expect, it } from 'vitest';

import { numericFormat } from './index';

describe('numericFormat', () => {
  it('prefixes a $ symbol by default', () => {
    expect(numericFormat(1234.56)).toBe('$1,234.56');
    expect(numericFormat(1000)).toBe('$1,000.00');
    expect(numericFormat(-12.5)).toBe('-$12.50');
  });

  it('respects a custom precision', () => {
    expect(numericFormat(1234, { symbol: '¥', precision: 0 })).toBe('¥1,234');
    expect(numericFormat(1234.567, { precision: 3 })).toBe('$1,234.567');
  });

  it('parses numeric strings regardless of custom separators', () => {
    expect(
      numericFormat('1234.56', { symbol: '', decimal: ',', separator: '.' }),
    ).toBe('1.234,56');
  });

  it('accepts a custom format function', () => {
    expect(numericFormat(1234.56, (value) => `USD ${value?.value}`)).toBe(
      'USD 1234.56',
    );
  });

  it('uses a custom symbol with thousand separators', () => {
    expect(numericFormat(1234.56, { symbol: '¥' })).toBe('¥1,234.56');
    expect(numericFormat(1000, { symbol: '¥' })).toBe('¥1,000.00');
  });

  it('allows overriding decimal and thousand separators', () => {
    expect(
      numericFormat(1234.56, { symbol: '', decimal: ',', separator: '.' }),
    ).toBe('1.234,56');
  });
});
