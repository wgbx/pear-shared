import { useStore } from 'jotai';
import { useMemo } from 'react';

import { type JotaiStore } from '@/components/JotaiProvider';

export interface UseAtomImperativeReturn {
  /** Read the current value of an atom. Does not subscribe. */
  get: JotaiStore['get'];
  /** Write an atom (value or updater function). */
  set: JotaiStore['set'];
}

/**
 * Read and write jotai atoms imperatively, without subscribing to them.
 *
 * Unlike `useAtomValue`, calling `get` does not re-render the component when
 * the atom changes. Use it inside event handlers, listeners and async
 * callbacks where you need the value at the moment the event happens.
 * Do not use `get` during render to display a value; use `useAtomValue`.
 *
 * Unrelated to React's `useImperativeHandle`.
 *
 * Operates on the store of the nearest jotai `Provider`
 * (or jotai's default store when there is none).
 *
 * @example
 * ```tsx
 * const { get, set } = useAtomImperative();
 *
 * useEventListener('popstate', () => {
 *   const { history } = get(routeHistoryAtom);
 *   set(routeHistoryAtom, { history, depth: history.length });
 * });
 * ```
 */
export function useAtomImperative(): UseAtomImperativeReturn {
  const store = useStore();

  return useMemo(() => ({ get: store.get, set: store.set }), [store]);
}
