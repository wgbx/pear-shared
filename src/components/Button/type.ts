import { type ButtonProps as MuiButtonProps } from '@mui/material';
import { type ReactNode } from 'react';

import { type ButtonAppearance } from '@/constants/buttonAppearance';
import { type UiSize } from '@/constants/uiSize';

export type { ButtonAppearance } from '@/constants/buttonAppearance';
export type { ButtonSizeToken } from '@/constants/buttonSizeToken';
export type { UiSize } from '@/constants/uiSize';

export { BUTTON_APPEARANCE } from '@/constants/buttonAppearance';
export { BUTTON_APPEARANCES } from '@/constants/buttonAppearances';
export { BUTTON_SIZE_CONFIG } from '@/constants/buttonSizeConfig';
export { BUTTON_SIZE_TOKEN } from '@/constants/buttonSizeToken';
export { resolveButtonSizeToken } from '@/constants/resolveButtonSizeToken';
export { UI_SIZE_TO_BUTTON_TOKEN } from '@/constants/uiSizeToButtonToken';

export { isUiSize } from '@/constants/isUiSize';
export { UI_SIZE } from '@/constants/uiSize';
export { UI_SIZES } from '@/constants/uiSizes';

export interface MainButtonProps extends Omit<
  MuiButtonProps,
  'loading' | 'size' | 'variant'
> {
  label?: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
  /**
   * When true, automatically shows loading while `onClick` returns a Promise.
   */
  isAsync?: boolean;
  appearance?: ButtonAppearance;
  size?: UiSize;
}
