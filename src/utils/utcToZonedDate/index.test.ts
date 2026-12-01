import { describe, expect, it } from 'vitest';

import { TIMEZONE_MAP } from '@/constants';
import { utcToZonedDate } from './index';

describe('utcToZonedDate', () => {
  it('shifts wall-clock time to America/Los_Angeles by default', () => {
    expect(utcToZonedDate('2025-01-15T20:00:00Z')?.toISOString()).toBe(
      '2025-01-15T12:00:00.000Z',
    );
  });

  it('accepts a custom timezone', () => {
    expect(
      utcToZonedDate('2025-01-15T20:00:00Z', {
        timeZone: TIMEZONE_MAP.ASIA_SHANGHAI,
      })?.toISOString(),
    ).toBe('2025-01-16T04:00:00.000Z');
  });

  it('returns null for invalid input', () => {
    expect(utcToZonedDate('not-a-date')).toBeNull();
  });
});
