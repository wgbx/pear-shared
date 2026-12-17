import { describe, expect, it } from 'vitest';

import { TIMEZONE_MAP } from '@/constants';
import { formatDateTimeDisplay } from './index';

const start = new Date('2026-09-22T18:00:00Z');
const end = new Date('2026-09-22T20:00:00Z');
const now = new Date('2026-06-01T00:00:00Z');
const timeZone = TIMEZONE_MAP.AMERICA_LOS_ANGELES;

describe('formatDateTimeDisplay', () => {
  it('defaults to the full variant in DEFAULT_TIMEZONE', () => {
    expect(formatDateTimeDisplay(start)).toBe('Tue, Sep 22, 2026 11:00 AM PDT');
  });

  it('formats a single value in the given timezone', () => {
    expect(formatDateTimeDisplay(start, { timeZone })).toBe(
      'Tue, Sep 22, 2026 11:00 AM PDT',
    );
    expect(
      formatDateTimeDisplay(start, { timeZone: TIMEZONE_MAP.AMERICA_NEW_YORK }),
    ).toBe('Tue, Sep 22, 2026 2:00 PM EDT');
  });

  it('does not zero-pad the day', () => {
    expect(
      formatDateTimeDisplay(new Date('2026-10-04T02:30:00Z'), { timeZone }),
    ).toBe('Sat, Oct 3, 2026 7:30 PM PDT');
  });

  it('formats the full variant with weekday and year', () => {
    expect(
      formatDateTimeDisplay(new Date('2026-10-25T02:30:00Z'), {
        timeZone,
        variant: 'full',
      }),
    ).toBe('Sat, Oct 24, 2026 7:30 PM PDT');
  });

  describe('short variant', () => {
    const value = new Date('2026-10-25T02:30:00Z');

    it('omits weekday and the current year', () => {
      expect(
        formatDateTimeDisplay(value, { timeZone, variant: 'short', now }),
      ).toBe('Oct 24, 7:30 PM PDT');
    });

    it('keeps the year when it is not the current year', () => {
      expect(
        formatDateTimeDisplay(value, {
          timeZone,
          variant: 'short',
          now: new Date('2025-06-01T00:00:00Z'),
        }),
      ).toBe('Oct 24, 2026 7:30 PM PDT');
    });

    it('compares years in the display timezone', () => {
      // 2027-01-01T03:00Z is still Dec 31, 2026 in Los Angeles.
      expect(
        formatDateTimeDisplay(new Date('2027-01-01T03:00:00Z'), {
          timeZone,
          variant: 'short',
          now,
        }),
      ).toBe('Dec 31, 7:00 PM PST');
      expect(
        formatDateTimeDisplay(new Date('2027-01-01T08:00:00Z'), {
          timeZone,
          variant: 'short',
          now,
        }),
      ).toBe('Jan 1, 2027 12:00 AM PST');
    });

    it('defaults now to the current time', () => {
      const currentYear = new Date().getUTCFullYear();

      expect(
        formatDateTimeDisplay(new Date(Date.UTC(currentYear, 5, 15, 12)), {
          timeZone: TIMEZONE_MAP.UTC,
          variant: 'short',
        }),
      ).toBe('Jun 15, 12:00 PM UTC');
    });
  });

  it('falls back to the full variant when variant is undefined', () => {
    expect(formatDateTimeDisplay(start, { variant: undefined })).toBe(
      'Tue, Sep 22, 2026 11:00 AM PDT',
    );
  });

  it('formats a range with a single timezone suffix', () => {
    expect(formatDateTimeDisplay(start, { end, timeZone })).toBe(
      'Tue, Sep 22, 2026 11:00 AM - Tue, Sep 22, 2026 1:00 PM PDT',
    );
    expect(
      formatDateTimeDisplay(start, { end, timeZone, variant: 'short', now }),
    ).toBe('Sep 22, 11:00 AM - Sep 22, 1:00 PM PDT');
  });

  it('collapses identical start and end', () => {
    expect(formatDateTimeDisplay(start, { end: new Date(start) })).toBe(
      'Tue, Sep 22, 2026 11:00 AM PDT',
    );
  });

  it('ignores a null or invalid end', () => {
    expect(formatDateTimeDisplay(start, { end: null })).toBe(
      'Tue, Sep 22, 2026 11:00 AM PDT',
    );
    expect(formatDateTimeDisplay(start, { end: new Date('invalid') })).toBe(
      'Tue, Sep 22, 2026 11:00 AM PDT',
    );
  });

  it('returns an empty string for missing or invalid input', () => {
    expect(formatDateTimeDisplay()).toBe('');
    expect(formatDateTimeDisplay(null)).toBe('');
    expect(formatDateTimeDisplay(new Date('invalid'))).toBe('');
  });
});
