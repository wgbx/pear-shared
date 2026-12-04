import { type IconButtonProps as MuiIconButtonProps } from '@mui/material';
import { type ReactNode } from 'react';

import { UI_SIZE, type UiSize } from '@/constants';

/** IconButton supports three `UI_SIZE` values; `xsmall` is not allowed. */
export type IconButtonSize = Exclude<UiSize, typeof UI_SIZE.XSMALL>;

export const ICON_BUTTON_SIZES = [
  UI_SIZE.LARGE,
  UI_SIZE.MEDIUM,
  UI_SIZE.SMALL,
] as const satisfies readonly IconButtonSize[];

export const ICON_BUTTON_SIZE_CONFIG: Record<
  IconButtonSize,
  { iconSize: string }
> = {
  [UI_SIZE.LARGE]: { iconSize: '3rem' },
  [UI_SIZE.MEDIUM]: { iconSize: '1.5rem' },
  [UI_SIZE.SMALL]: { iconSize: '1rem' },
};

export function resolveIconButtonSize(size: unknown): IconButtonSize {
  if (
    size === UI_SIZE.LARGE ||
    size === UI_SIZE.MEDIUM ||
    size === UI_SIZE.SMALL
  ) {
    return size;
  }

  return UI_SIZE.MEDIUM;
}

export interface IconButtonProps extends Omit<
  MuiIconButtonProps,
  'children' | 'size'
> {
  /** Icon content. */
  icon: ReactNode;
  /** Accessible label. Defaults to the icon component name. */
  label?: string;
  /** Icon size token. Maps to rem glyph sizes (`3rem` / `1.5rem` / `1rem`). */
  size?: IconButtonSize;
}
