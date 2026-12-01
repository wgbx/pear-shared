---
title: useAtomImperative
---

# useAtomImperative

Read and write jotai atoms imperatively, without subscribing to them. Calling `get` never re-renders the component when the atom changes.

Use it inside event handlers, listeners and async callbacks where you need the value at the moment the event happens. It is unrelated to React's `useImperativeHandle`.

It operates on the store of the nearest jotai `Provider` (or jotai's default store when there is none), so it reads the same data as `useAtomValue`.

> Do not call `get` during render to display a value. The component will not update when the atom changes. Use `useAtomValue` for that.

## Examples

### Read without subscribing

Click **+1** a few times. The `useAtomValue` card re-renders on every change, while the `useAtomImperative` card only re-renders when you click **Read now**.

```tsx
import { Button, useAtomImperative } from '@bosinc/shared';
import { Divider, Paper, Stack, Typography } from '@mui/material';
import { atom, useAtomValue } from 'jotai';
import { type ReactNode, useEffect, useRef, useState } from 'react';

const countAtom = atom(0);

// Counts commits by writing straight to the DOM, so the counter never causes a
// re-render itself and is not inflated by StrictMode's double rendering.
function useRenderCount() {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useRef(0);

  useEffect(() => {
    count.current += 1;
    if (ref.current) ref.current.textContent = String(count.current);
  });
  useEffect(
    () => () => {
      count.current = 0;
    },
    [],
  );

  return ref;
}

function Card({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <Paper variant="outlined" sx={{ flex: 1, p: 2 }}>
      <Stack sx={{ gap: 1 }}>
        <div>
          <Typography variant="subtitle2">{title}</Typography>
          <Typography variant="body2" sx={{ color: 'shades.600' }}>
            {hint}
          </Typography>
        </div>
        <Divider />
        {children}
      </Stack>
    </Paper>
  );
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack
      sx={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Typography variant="body2" sx={{ color: 'shades.600' }}>
        {label}
      </Typography>
      {children}
    </Stack>
  );
}

function Subscribed() {
  const count = useAtomValue(countAtom);
  const renders = useRenderCount();

  return (
    <Card title="useAtomValue" hint="Subscribes: re-renders on every change.">
      <Stat label="count">
        <Typography variant="subtitle2">{count}</Typography>
      </Stat>
      <Stat label="renders">
        <Typography ref={renders} component="span" variant="subtitle2" />
      </Stat>
    </Card>
  );
}

function Imperative() {
  const { get } = useAtomImperative();
  const [snapshot, setSnapshot] = useState<number>();
  const renders = useRenderCount();

  return (
    <Card
      title="useAtomImperative"
      hint="Does not subscribe: reads only when asked."
    >
      <Stat label="snapshot">
        <Typography variant="subtitle2">{snapshot ?? '-'}</Typography>
      </Stat>
      <Stat label="renders">
        <Typography ref={renders} component="span" variant="subtitle2" />
      </Stat>
      <Button onClick={() => setSnapshot(get(countAtom))}>Read now</Button>
    </Card>
  );
}

export default () => {
  const { set } = useAtomImperative();

  return (
    <Stack sx={{ gap: 2 }}>
      <Stack sx={{ flexDirection: 'row' }}>
        <Button onClick={() => set(countAtom, (prev) => prev + 1)}>+1</Button>
      </Stack>
      <Stack sx={{ flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <Subscribed />
        <Imperative />
      </Stack>
    </Stack>
  );
};
```

### In an event listener

Click the button to change the count, then press any key. The listener reads the latest `count` at the moment of the key press. `KeyReader` never subscribes to `countAtom`, so it does not re-render when the count changes.

```tsx
import { Button, useAtomImperative } from '@bosinc/shared';
import { Paper, Stack, Typography } from '@mui/material';
import { useEventListener } from 'ahooks';
import { atom, useAtomValue } from 'jotai';
import { useState } from 'react';

const countAtom = atom(0);

function Counter() {
  const count = useAtomValue(countAtom);
  const { set } = useAtomImperative();

  return (
    <Button onClick={() => set(countAtom, (prev) => prev + 1)}>
      count: {count}
    </Button>
  );
}

function KeyReader() {
  const { get } = useAtomImperative();
  const [message, setMessage] = useState('Press any key');

  useEventListener('keydown', (event) => {
    setMessage(`"${event.key}" pressed, count = ${get(countAtom)}`);
  });

  return (
    <Typography variant="body2" sx={{ color: 'shades.600' }}>
      {message}
    </Typography>
  );
}

export default () => (
  <Paper variant="outlined" sx={{ p: 2 }}>
    <Stack sx={{ alignItems: 'flex-start', gap: 1.5 }}>
      <Counter />
      <KeyReader />
    </Stack>
  </Paper>
);
```

## API

### Returns

| Property | Description                                           | Type                                                                                                        |
| -------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| get      | Read the current value of an atom. Does not subscribe | `<Value>(atom: Atom<Value>) => Value`                                                                       |
| set      | Write an atom with a value or an updater function     | `<Value, Args extends unknown[], Result>(atom: WritableAtom<Value, Args, Result>, ...args: Args) => Result` |

The returned object is stable for the lifetime of the store. It may gain more members in the future; destructure only what you need.
