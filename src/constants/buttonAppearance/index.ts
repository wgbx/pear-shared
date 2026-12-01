/** Pear Design Btn-CTA appearance (Figma Primary / No Border). */
export const BUTTON_APPEARANCE = {
  PRIMARY: 'primary',
  GHOST: 'ghost',
  OUTLINE: 'outline',
} as const;

export type ButtonAppearance =
  (typeof BUTTON_APPEARANCE)[keyof typeof BUTTON_APPEARANCE];
