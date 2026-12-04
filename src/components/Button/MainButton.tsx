import { CircularProgress, Button as MuiButton, styled } from '@mui/material';
import { useBoolean, useMemoizedFn } from 'ahooks';
import { type MouseEvent, type ReactElement, type ReactNode } from 'react';

import { isPromiseLike } from '@/utils';

import { getButtonStyles } from './getButtonStyles';
import {
  BUTTON_APPEARANCE,
  BUTTON_SIZE_CONFIG,
  UI_SIZE,
  type ButtonAppearance,
  type ButtonSizeToken,
  type MainButtonProps,
  resolveButtonSizeToken,
} from './type';

const StyledMainButton = styled(MuiButton, {
  name: 'MainButton',
  slot: 'root',
  shouldForwardProp: (prop) => prop !== 'appearance' && prop !== 'sizeToken',
})<{
  appearance: ButtonAppearance;
  sizeToken: ButtonSizeToken;
}>(({ theme, appearance, sizeToken }) =>
  getButtonStyles(theme, appearance, sizeToken),
);

function resolveAccessibleName(label: ReactNode, children: ReactNode) {
  if (typeof label === 'string' || typeof label === 'number') {
    return String(label);
  }
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }
  return undefined;
}

/**
 * Pear Design **Btn-CTA** button with `appearance`, `UI_SIZE`, and `isAsync`
 * (defaults to `true` so Promise `onClick` handlers show loading automatically).
 */
export function MainButton({
  label,
  children,
  icon,
  startIcon,
  endIcon,
  loading,
  isAsync = true,
  disabled,
  appearance = BUTTON_APPEARANCE.PRIMARY,
  size = UI_SIZE.MEDIUM,
  disableRipple = true,
  sx,
  onClick,
  'aria-label': ariaLabel,
  'aria-busy': ariaBusy,
  ...restProps
}: MainButtonProps): ReactElement {
  const [autoLoading, { setTrue: startLoading, setFalse: stopLoading }] =
    useBoolean(false);

  const handleClick = useMemoizedFn(
    async (event: MouseEvent<HTMLButtonElement>) => {
      if (!onClick) {
        return;
      }

      let shouldStopLoading = false;

      try {
        const result = onClick(event);
        if (!isAsync || !isPromiseLike(result)) {
          return result;
        }

        startLoading();
        shouldStopLoading = true;
        return await result;
      } finally {
        if (shouldStopLoading) {
          stopLoading();
        }
      }
    },
  );

  const showLoading = Boolean(loading) || autoLoading;
  const sizeToken = resolveButtonSizeToken(size);
  const loadingSize = BUTTON_SIZE_CONFIG[sizeToken].loadingSize;
  const loadingColor =
    appearance === BUTTON_APPEARANCE.PRIMARY ? 'white.a100' : 'green.900';
  const accessibleName = resolveAccessibleName(label, children);

  return (
    <StyledMainButton
      {...restProps}
      appearance={appearance}
      sizeToken={sizeToken}
      variant="contained"
      color="inherit"
      disableRipple={disableRipple}
      startIcon={showLoading ? undefined : (startIcon ?? icon)}
      endIcon={showLoading ? undefined : endIcon}
      disabled={Boolean(disabled) || showLoading}
      onClick={handleClick}
      sx={sx}
      // Keep the action name while the label is replaced by a spinner.
      aria-label={showLoading ? (ariaLabel ?? accessibleName) : ariaLabel}
      aria-busy={showLoading ? true : ariaBusy}
    >
      {showLoading ? (
        <CircularProgress
          size={loadingSize}
          thickness={5}
          aria-hidden
          sx={{ color: loadingColor }}
        />
      ) : (
        (children ?? label)
      )}
    </StyledMainButton>
  );
}

MainButton.displayName = 'MainButton';

export type { MainButtonProps } from './type';
