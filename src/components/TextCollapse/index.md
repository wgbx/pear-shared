---
title: TextCollapse
---

# TextCollapse

Displays text with a line clamp when it overflows. Users can expand and collapse the text with a smooth height transition, and clicking the text toggles it by default.

## Examples

### Basic Usage

```tsx
import { TextCollapse } from '@bosinc/shared';
import { Box } from '@mui/material';

export default () => {
  return (
    <Box sx={{ width: 240 }}>
      <TextCollapse>
        This paragraph can span beyond the available width. Extra content is
        hidden with an ellipsis and can be expanded in place.
      </TextCollapse>
    </Box>
  );
};
```

### Multi-line Collapse

Set `lines` to control the number of visible lines before the text collapses.

```tsx
import { TextCollapse } from '@bosinc/shared';
import { Box } from '@mui/material';

export default () => {
  return (
    <Box sx={{ width: 320 }}>
      <TextCollapse lines={2}>
        This paragraph can span up to two lines. Extra content is hidden until
        the user expands it, then the full text is shown in place.
      </TextCollapse>
    </Box>
  );
};
```

### Button-only Toggle

Set `toggleOnTextClick={false}` when only the arrow button should toggle the text.

```tsx
import { TextCollapse } from '@bosinc/shared';
import { Box } from '@mui/material';

export default () => {
  return (
    <Box sx={{ width: 240 }}>
      <TextCollapse lines={2} toggleOnTextClick={false}>
        Click the arrow to expand this text. Clicking the text itself does not
        change the collapsed state.
      </TextCollapse>
    </Box>
  );
};
```

### Disable Animation

Pass `animated={false}` to switch immediately between the collapsed and expanded states.

```tsx
import { TextCollapse } from '@bosinc/shared';
import { Box } from '@mui/material';

export default () => {
  return (
    <Box sx={{ width: 240 }}>
      <TextCollapse lines={2} animated={false}>
        This text expands and collapses immediately without a height transition.
      </TextCollapse>
    </Box>
  );
};
```

### Custom Labels and Slots

Use `expandLabel` and `collapseLabel` for localized accessible names. Pass props through `slotProps` to customize the root text and toggle button.

```tsx
import { TextCollapse } from '@bosinc/shared';
import { Box } from '@mui/material';

export default () => {
  return (
    <Box sx={{ width: 240 }}>
      <TextCollapse
        lines={2}
        expandLabel="Show full description"
        collapseLabel="Hide full description"
        slotProps={{
          root: { sx: { color: 'shades.700', fontSize: '0.875rem' } },
          toggleButton: { sx: { width: '1.5rem', height: '1.5rem' } },
        }}
      >
        This example provides localized accessible labels and custom styles for
        both slots.
      </TextCollapse>
    </Box>
  );
};
```

## API

### TextCollapseProps

| Property          | Description                                        | Type                    | Required | Default      |
| ----------------- | -------------------------------------------------- | ----------------------- | -------- | ------------ |
| children          | Text content to render                             | `ReactNode`             | ✅       | -            |
| lines             | Maximum visible lines before truncation            | `number`                | -        | `1`          |
| toggleOnTextClick | Whether overflowing text toggles expansion         | `boolean`               | -        | `true`       |
| animated          | Whether expanding and collapsing uses a transition | `boolean`               | -        | `true`       |
| expandLabel       | Accessible label for the expand button             | `string`                | -        | `'Expand'`   |
| collapseLabel     | Accessible label for the collapse button           | `string`                | -        | `'Collapse'` |
| slotProps         | Props for the root text and toggle button slots    | `TextCollapseSlotProps` | -        | -            |

### TextCollapseSlotProps

| Property     | Description                                                                         | Type                                             |
| ------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------ |
| root         | Props passed to the root `Typography`; excludes `children`                          | `Omit<TypographyProps, 'children'>`              |
| toggleButton | Props passed to the expand/collapse `IconButton`; excludes `children` and `onClick` | `Omit<IconButtonProps, 'children' \| 'onClick'>` |
