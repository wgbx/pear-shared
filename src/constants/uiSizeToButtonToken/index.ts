import {
  BUTTON_SIZE_TOKEN,
  type ButtonSizeToken,
} from '@/constants/buttonSizeToken';
import { UI_SIZE, type UiSize } from '@/constants/uiSize';

export const UI_SIZE_TO_BUTTON_TOKEN: Record<UiSize, ButtonSizeToken> = {
  [UI_SIZE.LARGE]: BUTTON_SIZE_TOKEN.L48,
  [UI_SIZE.MEDIUM]: BUTTON_SIZE_TOKEN.L42,
  [UI_SIZE.SMALL]: BUTTON_SIZE_TOKEN.M32,
  [UI_SIZE.XSMALL]: BUTTON_SIZE_TOKEN.S24,
};
