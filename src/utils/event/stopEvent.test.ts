import { type MouseEvent as ReactMouseEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { stopEvent } from './stopEvent';

function createFakeEvent() {
  return { preventDefault: vi.fn(), stopPropagation: vi.fn() };
}

describe('stopEvent', () => {
  it('stops propagation and prevents the default action', () => {
    const event = createFakeEvent();

    stopEvent(event);

    expect(event.stopPropagation).toHaveBeenCalledTimes(1);
    expect(event.preventDefault).toHaveBeenCalledTimes(1);
  });

  it('cancels a real cancelable event', () => {
    const event = new Event('click', { bubbles: true, cancelable: true });

    stopEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  it('accepts a React synthetic event', () => {
    const event = createFakeEvent() as unknown as ReactMouseEvent;

    stopEvent(event);

    expect(event.stopPropagation).toHaveBeenCalledTimes(1);
    expect(event.preventDefault).toHaveBeenCalledTimes(1);
  });

  it('does nothing without an event', () => {
    expect(() => stopEvent()).not.toThrow();
    expect(() => stopEvent(undefined)).not.toThrow();
  });
});
