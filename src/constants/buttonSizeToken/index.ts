/** Internal Figma Btn-CTA size tokens. */
export const BUTTON_SIZE_TOKEN = {
  L48: 'l48',
  L42: 'l42',
  M32: 'm32',
  S24: 's24',
} as const;

export type ButtonSizeToken =
  (typeof BUTTON_SIZE_TOKEN)[keyof typeof BUTTON_SIZE_TOKEN];
