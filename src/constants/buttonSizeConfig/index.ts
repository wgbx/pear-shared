import {
  BUTTON_SIZE_TOKEN,
  type ButtonSizeToken,
} from '@/constants/buttonSizeToken';

export interface ButtonSizeConfig {
  height: number;
  paddingX: number;
  paddingY?: number;
  borderRadius: number;
  gap: number;
  /** Rem string for ADA font scaling (e.g. `1.5rem`). */
  iconSize: string;
  /** Rem string for ADA font scaling (e.g. `1rem`). */
  fontSize: string;
  fontWeight: number;
  /** Pixel size for MUI `CircularProgress` (not a CSS font-size). */
  loadingSize: number;
}

export const BUTTON_SIZE_CONFIG: Record<ButtonSizeToken, ButtonSizeConfig> = {
  [BUTTON_SIZE_TOKEN.L48]: {
    height: 48,
    paddingX: 40,
    paddingY: 12,
    borderRadius: 1.5,
    gap: 8,
    iconSize: '1.5rem',
    fontSize: '1rem',
    fontWeight: 600,
    loadingSize: 20,
  },
  [BUTTON_SIZE_TOKEN.L42]: {
    height: 42,
    paddingX: 24,
    borderRadius: 1.25,
    gap: 8,
    iconSize: '1.25rem',
    fontSize: '0.875rem',
    fontWeight: 700,
    loadingSize: 18,
  },
  [BUTTON_SIZE_TOKEN.M32]: {
    height: 32,
    paddingX: 12,
    paddingY: 4,
    borderRadius: 1,
    gap: 4,
    iconSize: '1rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    loadingSize: 16,
  },
  [BUTTON_SIZE_TOKEN.S24]: {
    height: 24,
    paddingX: 8,
    paddingY: 4,
    borderRadius: 0.75,
    gap: 4,
    iconSize: '1rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    loadingSize: 14,
  },
};
