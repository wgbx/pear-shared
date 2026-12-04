import { type ButtonProps as MuiButtonProps } from '@mui/material';
import { type ReactNode } from 'react';

import { type ButtonAppearance, type UiSize } from '@/constants';

export type { ButtonAppearance, ButtonSizeToken, UiSize } from '@/constants';

export {
  BUTTON_APPEARANCE,
  BUTTON_APPEARANCES,
  BUTTON_SIZE_CONFIG,
  BUTTON_SIZE_TOKEN,
  resolveButtonSizeToken,
  UI_SIZE_TO_BUTTON_TOKEN,
} from '@/constants';

export { isUiSize, UI_SIZE, UI_SIZES } from '@/constants';

export interface MainButtonProps extends Omit<
  MuiButtonProps,
  'loading' | 'size' | 'variant'
> {
  label?: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
  /**
   * When true (default), automatically shows loading while `onClick` returns a
   * Promise. Pass `false` to opt out (e.g. navigation-only clicks).
   */
  isAsync?: boolean;
  appearance?: ButtonAppearance;
  size?: UiSize;
}
