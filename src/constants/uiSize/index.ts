/** Pear Design shared component size scale — largest (48px) to smallest (24px). */
export const UI_SIZE = {
  LARGE: 'large',
  MEDIUM: 'medium',
  SMALL: 'small',
  XSMALL: 'xsmall',
} as const;

export type UiSize = (typeof UI_SIZE)[keyof typeof UI_SIZE];
