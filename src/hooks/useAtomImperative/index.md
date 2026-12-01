---
title: useAtomImperative
---

# useAtomImperative

Read and write jotai atoms imperatively, without subscribing to them. Calling `get` never re-renders the component when the atom changes.

Use it inside event handlers, listeners and async callbacks where you need the value at the moment the event happens. It is unrelated to React's `useImperativeHandle`.

It operates on the store of the nearest jotai `Provider` (or jotai's default store when there is none), so it reads the same data as `useAtomValue`.

> Do not call `get` during render to display a value. The component will not update when the atom changes. Use `useAtomValue` for that.

## Examples

### Basic usage

Click **+1** a few times: the snapshot does not change, because the component does not subscribe to the atom. Click **Read** to get the current value.

```tsx
import { Button, useAtomImperative } from '@bosinc/shared';
import { Stack, Typography } from '@mui/material';
import { atom } from 'jotai';
import { useState } from 'react';

const countAtom = atom(0);

export default () => {
  const { get, set } = useAtomImperative();
  const [snapshot, setSnapshot] = useState<number>();

  return (
    <Stack sx={{ alignItems: 'flex-start', gap: 1 }}>
      <Stack sx={{ flexDirection: 'row', gap: 1 }}>
        <Button onClick={() => set(countAtom, (prev) => prev + 1)}>+1</Button>
        <Button onClick={() => setSnapshot(get(countAtom))}>Read</Button>
      </Stack>
      <Typography variant="body2">snapshot: {snapshot ?? '-'}</Typography>
    </Stack>
  );
};
```

### In an event listener

Click **+1**, then press any key. The listener reads the latest value at the moment of the key press, without the component subscribing to the atom.

```tsx
import { Button, useAtomImperative } from '@bosinc/shared';
import { Stack, Typography } from '@mui/material';
import { useEventListener } from 'ahooks';
import { atom } from 'jotai';
import { useState } from 'react';

const countAtom = atom(0);

export default () => {
  const { get, set } = useAtomImperative();
  const [message, setMessage] = useState('Press any key');

  useEventListener('keydown', (event) => {
    setMessage(`"${event.key}" pressed, count = ${get(countAtom)}`);
  });

  return (
    <Stack sx={{ alignItems: 'flex-start', gap: 1 }}>
      <Button onClick={() => set(countAtom, (prev) => prev + 1)}>+1</Button>
      <Typography variant="body2">{message}</Typography>
    </Stack>
  );
};
```

## API

### Returns

| Property | Description                                           | Type                                                                                                        |
| -------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| get      | Read the current value of an atom. Does not subscribe | `<Value>(atom: Atom<Value>) => Value`                                                                       |
| set      | Write an atom with a value or an updater function     | `<Value, Args extends unknown[], Result>(atom: WritableAtom<Value, Args, Result>, ...args: Args) => Result` |

The returned object is stable for the lifetime of the store. It may gain more members in the future; destructure only what you need.
