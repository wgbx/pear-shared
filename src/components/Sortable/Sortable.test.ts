import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Sortable } from './Sortable';

describe('Sortable', () => {
  it('renders every item through renderItem in order', () => {
    const items = [
      { id: 'a', label: 'Alpha' },
      { id: 'b', label: 'Beta' },
      { id: 'c', label: 'Gamma' },
    ];

    const html = renderToString(
      createElement(Sortable<(typeof items)[number]>, {
        items,
        getId: (item) => item.id,
        onChange: () => {},
        renderItem: (item, { ref, index }) =>
          createElement(
            'li',
            { ref: ref as never, 'data-index': index },
            item.label,
          ),
      }),
    );

    expect(html.indexOf('Alpha')).toBeLessThan(html.indexOf('Beta'));
    expect(html.indexOf('Beta')).toBeLessThan(html.indexOf('Gamma'));
    expect(html).toContain('data-index="2"');
  });
});
