'use client';

import {
  Fragment,
  type ReactElement,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { type RemountOnRevealProps } from './type';

/**
 * Remounts its children each time they are shown again after being hidden by
 * React's `<Activity>`.
 *
 * `<Activity mode="hidden">` keeps the tree mounted, so state survives the
 * round trip. This is what e.g. Next.js with `cacheComponents` does for routes
 * you navigate away from. Wrap content that should start fresh on return
 * (forms, scoped stores, hydrate-once initial values) and it is remounted
 * before paint.
 *
 * React re-runs layout effects when an `<Activity>` becomes visible; bumping
 * the key there remounts the children. The first mount is skipped.
 *
 * With `reactStrictMode`, its simulated unmount/remount looks like a reveal, so
 * in development each wrapped tree remounts once on its first visit.
 */
export function RemountOnReveal({
  children,
}: RemountOnRevealProps): ReactElement {
  const [revealCount, setRevealCount] = useState(0);
  const hasMountedRef = useRef(false);

  useLayoutEffect(() => {
    if (hasMountedRef.current) setRevealCount((count) => count + 1);
    hasMountedRef.current = true;
  }, []);

  return <Fragment key={revealCount}>{children}</Fragment>;
}
