---
title: RemountOnReveal
---

# RemountOnReveal

Remounts its children each time they are shown again after being hidden by React's `<Activity>`. It only has an effect inside an `<Activity>`.

`<Activity mode="hidden">` keeps the tree mounted, so state survives the round trip. This is what Next.js with `cacheComponents` does for routes you navigate away from. Wrap content that should start fresh when it comes back, such as forms, scoped stores or hydrate-once initial values.

## Examples

### Reset on show

Type into both fields, click **Hide**, then **Show**. The plain field keeps its text, the one wrapped in `RemountOnReveal` is reset.

```tsx
import { Button, RemountOnReveal } from '@bosinc/shared';
import { Stack, TextField } from '@mui/material';
import { Activity, useState } from 'react';

export default () => {
  const [visible, setVisible] = useState(true);

  return (
    <Stack sx={{ alignItems: 'flex-start', gap: 1.5 }}>
      <Button onClick={() => setVisible((prev) => !prev)}>
        {visible ? 'Hide' : 'Show'}
      </Button>
      <Activity mode={visible ? 'visible' : 'hidden'}>
        <Stack sx={{ gap: 1.5 }}>
          <TextField label="Kept (plain Activity)" size="small" />
          <RemountOnReveal>
            <TextField label="Reset (RemountOnReveal)" size="small" />
          </RemountOnReveal>
        </Stack>
      </Activity>
    </Stack>
  );
};
```

### In a Next.js page

```tsx | pure
import { RemountOnReveal } from '@bosinc/shared';

export default function Page() {
  return (
    <RemountOnReveal>
      <SignupForm />
    </RemountOnReveal>
  );
}
```

## Notes

- The first mount is skipped. Only later reveals remount the children.
- With `reactStrictMode`, the simulated unmount/remount looks like a reveal, so in development each wrapped tree remounts once on its first visit. This does not happen in production.
- Children are remounted with the props of the latest render.

## API

### RemountOnRevealProps

| Property | Description                       | Type        | Required | Default |
| -------- | --------------------------------- | ----------- | -------- | ------- |
| children | Content to remount on each reveal | `ReactNode` | `-`      | `-`     |
