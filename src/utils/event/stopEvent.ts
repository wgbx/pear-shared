/**
 * Stops an event from bubbling up and cancels its default action.
 * Equivalent to calling `event.stopPropagation()` and `event.preventDefault()`.
 *
 * Works with both native and React synthetic events. The event is optional, so
 * it can be called without one.
 *
 * Use it for an interactive element inside another clickable one, such as a
 * link inside a clickable card. If you only need one of the two, call that
 * method directly: `preventDefault` also blocks the browser's own behavior,
 * such as following a link or toggling a checkbox.
 *
 * @param event - The event to stop
 *
 * @example
 * ```ts
 * button.addEventListener('click', (event) => {
 *   stopEvent(event);
 *   openSettings();
 * });
 * ```
 */
export function stopEvent(
  event?: Pick<Event, 'preventDefault' | 'stopPropagation'>,
): void {
  event?.preventDefault();
  event?.stopPropagation();
}
