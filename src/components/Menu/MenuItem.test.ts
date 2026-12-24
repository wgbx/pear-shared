import { createTheme, ThemeProvider } from '@mui/material/styles';
import { createElement, forwardRef, type ComponentProps } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { MenuItem } from './MenuItem';
import type { MenuItemProps } from './type';

const theme = createTheme({
  palette: { shades: { 900: '#111111' } } as never,
});

// Emotion inlines <style> tags ahead of the markup during SSR.
function renderItem(props: MenuItemProps) {
  return renderToString(
    createElement(ThemeProvider, { theme }, createElement(MenuItem, props)),
  ).replace(/<style[^>]*>.*?<\/style>/g, '');
}

const RouterLink = forwardRef<HTMLAnchorElement, ComponentProps<'a'>>(
  function RouterLink(props, ref) {
    return createElement('a', { ...props, ref, 'data-router-link': '' });
  },
);

describe('MenuItem links', () => {
  it('renders a plain menu item without href', () => {
    const html = renderItem({ label: 'Edit', onClick: () => {} });

    expect(html).toMatch(/^<li[^>]*role="menuitem"/);
    expect(html).not.toContain('href=');
  });

  it('renders an anchor that keeps the menuitem role when href is set', () => {
    const html = renderItem({ label: 'View event', href: '/events/1' });

    expect(html).toMatch(/^<a[^>]*role="menuitem"/);
    expect(html).toContain('href="/events/1"');
    expect(html).toContain('MuiMenuItem-root');
  });

  it('renders href items through LinkComponent', () => {
    const html = renderItem({
      label: 'View event',
      href: '/events/1',
      LinkComponent: RouterLink,
    });

    expect(html).toContain('data-router-link=""');
    expect(html).toContain('href="/events/1"');
  });

  it("renders href items through the theme's ButtonBase LinkComponent", () => {
    const linkTheme = createTheme({
      palette: { shades: { 900: '#111111' } } as never,
      components: {
        MuiButtonBase: { defaultProps: { LinkComponent: RouterLink } },
      },
    });
    const html = renderToString(
      createElement(
        ThemeProvider,
        { theme: linkTheme },
        createElement(MenuItem, { label: 'View event', href: '/events/1' }),
      ),
    ).replace(/<style[^>]*>.*?<\/style>/g, '');

    expect(html).toContain('data-router-link=""');
    expect(html).toContain('href="/events/1"');
  });

  it('drops the destination when disabled', () => {
    const html = renderItem({
      label: 'View event',
      href: '/events/1',
      disabled: true,
    });

    expect(html).toMatch(/^<li/);
    expect(html).not.toContain('href=');
  });
});
