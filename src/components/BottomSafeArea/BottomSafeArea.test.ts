import { createElement, createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { BottomSafeArea } from './BottomSafeArea';

const SAFE_AREA = 'padding-bottom:max(env(safe-area-inset-bottom), 0px)';

describe('BottomSafeArea', () => {
  it('pads the bottom by the safe-area inset and renders its children', () => {
    const html = renderToString(createElement(BottomSafeArea, null, 'hello'));

    expect(html).toContain(SAFE_AREA);
    expect(html).toContain('>hello</div>');
  });

  it('works as an empty spacer', () => {
    const html = renderToString(createElement(BottomSafeArea));

    expect(html).toContain(SAFE_AREA);
    expect(html).toMatch(/><\/div>$/);
  });

  it('adds other sx styles and keeps the safe-area padding', () => {
    const html = renderToString(
      createElement(BottomSafeArea, { sx: { px: 2, pt: 1.5 } }, 'x'),
    );

    expect(html).toContain(SAFE_AREA);
    expect(html).toContain('padding-left:16px');
    expect(html).toContain('padding-top:12px');
  });

  it('lets sx replace the bottom padding by declaring it after', () => {
    const html = renderToString(
      createElement(BottomSafeArea, { sx: { pb: 3 } }, 'x'),
    );

    expect(html.indexOf('padding-bottom:24px')).toBeGreaterThan(
      html.indexOf(SAFE_AREA),
    );
  });

  it('accepts a ref for the root element', () => {
    const ref = createRef<HTMLDivElement>();

    expect(() =>
      renderToString(createElement(BottomSafeArea, { ref }, 'x')),
    ).not.toThrow();
  });
});
