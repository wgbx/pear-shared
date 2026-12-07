import { createTheme, ThemeProvider } from '@mui/material/styles';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { MainButton } from './MainButton';

const theme = createTheme({
  palette: {
    green: { 500: '#00aa00', 900: '#003300' },
    white: { a100: '#ffffff' },
    shades: { 100: '#f2f2f2', 400: '#bdbdbd' },
  } as never,
});

function renderButton(props: Parameters<typeof MainButton>[0]) {
  return renderToString(
    createElement(ThemeProvider, { theme }, createElement(MainButton, props)),
  );
}

describe('MainButton loading accessibility', () => {
  it('keeps the action name and marks busy while loading', () => {
    const html = renderButton({ label: 'Save', loading: true });

    expect(html).toContain('aria-label="Save"');
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain('>Save<');
  });

  it('falls back to string children for the name while loading', () => {
    const html = renderButton({ children: 'Submit', loading: true });

    expect(html).toContain('aria-label="Submit"');
  });

  it('prefers a caller-provided aria-label while loading', () => {
    const html = renderButton({
      label: 'Save',
      loading: true,
      'aria-label': 'Save draft',
    });

    expect(html).toContain('aria-label="Save draft"');
    expect(html).not.toContain('aria-label="Save"');
  });

  it('omits aria-label while loading when no name can be resolved', () => {
    const html = renderButton({
      label: createElement('span', null, 'Save'),
      loading: true,
    });

    expect(html).toContain('aria-busy="true"');
    expect(html).not.toContain('aria-label=');
  });

  it('restores the visible label when not loading', () => {
    const html = renderButton({ label: 'Save' });

    expect(html).toContain('>Save<');
    expect(html).not.toContain('aria-busy="true"');
    expect(html).not.toContain('aria-label="Save"');
  });
});
