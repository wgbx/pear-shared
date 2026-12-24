import { type IconButtonProps, type TypographyProps } from '@mui/material';
import type { ReactNode } from 'react';

export type TextCollapseSlotProps = {
  root?: Omit<TypographyProps, 'children'>;
  toggleButton?: Omit<IconButtonProps, 'children' | 'onClick'>;
};

export type TextCollapseProps = {
  children: ReactNode;
  /** Max visible lines before truncation. */
  lines?: number;
  /** Allows overflowing text to toggle expansion. Defaults to `true`. */
  toggleOnTextClick?: boolean;
  /** Uses a height transition when expanding and collapsing. Defaults to `true`. */
  animated?: boolean;
  /** Accessible label for the button that expands truncated text. */
  expandLabel?: string;
  /** Accessible label for the button that collapses expanded text. */
  collapseLabel?: string;
  slotProps?: TextCollapseSlotProps;
};
