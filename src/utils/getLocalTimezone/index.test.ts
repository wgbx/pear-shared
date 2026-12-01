import { describe, expect, it } from 'vitest';

import { getLocalTimezone } from './index';

describe('getLocalTimezone', () => {
  it('returns the process timezone', () => {
    expect(getLocalTimezone()).toBe('UTC');
  });
});
