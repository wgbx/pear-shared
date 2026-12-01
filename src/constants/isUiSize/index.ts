import { type UiSize } from '@/constants/uiSize';
import { UI_SIZES } from '@/constants/uiSizes';

export function isUiSize(size: unknown): size is UiSize {
  return (
    typeof size === 'string' && (UI_SIZES as readonly string[]).includes(size)
  );
}
