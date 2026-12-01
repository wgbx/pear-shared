---
title: event
---

# event

Event helpers that work with both native and React synthetic events.

## stopEvent

Stop an event from bubbling up **and** cancel its default action. It is the same as calling `event.stopPropagation()` and `event.preventDefault()` together. The event is optional, so it is safe to call without one.

```ts
import { stopEvent } from '@bosinc/shared';

stopEvent(event);
```

Use it for an interactive element inside another clickable one, so the click does not reach the parent:

```tsx | pure
import { Button, stopEvent } from '@bosinc/shared';

<Card onClick={openDetail}>
  <Button
    onClick={(event) => {
      stopEvent(event);
      openSettings();
    }}
  >
    Settings
  </Button>
</Card>;
```

> It does both on purpose. If you only need one, call that method directly. `preventDefault` also blocks the browser's own behavior, such as following a link, submitting a form or toggling a checkbox, so do not use `stopEvent` when you only want to keep the event from reaching a parent.

### Parameters

| Parameter | Description                                          | Type                                                 | Required |
| --------- | ---------------------------------------------------- | ---------------------------------------------------- | -------- |
| event     | The event to stop. Native and React events both work | `Pick<Event, 'preventDefault' \| 'stopPropagation'>` | `-`      |

Returns `void`.
