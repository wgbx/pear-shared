import { Box, styled } from '@mui/material';
import { forwardRef } from 'react';

import { type BottomSafeAreaProps } from './type';

const StyledBottomSafeArea = styled(Box, {
  name: 'BottomSafeArea',
  slot: 'root',
})({
  paddingBottom: 'max(env(safe-area-inset-bottom), 0px)',
});

/**
 * A box with `padding-bottom` equal to the device's bottom safe-area inset, so
 * content pinned to the bottom of the screen clears the home indicator or the
 * on-screen navigation bar.
 *
 * Needs `viewport-fit=cover` in the page's viewport meta tag; without it iOS
 * reports an inset of 0 and this has no effect.
 */
export const BottomSafeArea = forwardRef<HTMLDivElement, BottomSafeAreaProps>(
  function BottomSafeArea(props, ref) {
    return <StyledBottomSafeArea ref={ref} {...props} />;
  },
);
