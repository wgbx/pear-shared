import { type ButtonSizeToken } from '@/constants/buttonSizeToken';
import { isUiSize } from '@/constants/isUiSize';
import { UI_SIZE } from '@/constants/uiSize';
import { UI_SIZE_TO_BUTTON_TOKEN } from '@/constants/uiSizeToButtonToken';

export function resolveButtonSizeToken(size: unknown): ButtonSizeToken {
  if (isUiSize(size)) {
    return UI_SIZE_TO_BUTTON_TOKEN[size];
  }

  return UI_SIZE_TO_BUTTON_TOKEN[UI_SIZE.MEDIUM];
}
