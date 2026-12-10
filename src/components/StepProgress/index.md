---
title: StepProgress
---

# StepProgress

A header row for multi-step flows: an optional start action (close/back), a determinate progress bar, a step label, and an optional end action.

## Examples

### Basic Usage

```tsx
import { StepProgress } from '@bosinc/shared';

export default () => <StepProgress step={1} total={5} />;
```

### With actions

```tsx
import { IconButton, StepProgress } from '@bosinc/shared';
import { CloseLine } from '@mingcute/react';

export default () => (
  <StepProgress
    step={2}
    total={5}
    label="Step 2 of 5"
    startAction={<IconButton icon={<CloseLine />} label="Close" />}
  />
);
```

## API

### StepProgressProps (extends MUI StackProps)

| Property     | Description                                    | Type        | Required | Default                  |
| ------------ | ---------------------------------------------- | ----------- | -------- | ------------------------ |
| step         | Current step, 1-based                          | `number`    | ✅       | -                        |
| total        | Total number of steps                          | `number`    | ✅       | -                        |
| label        | Text next to the bar, also its accessible name | `string`    | -        | `Step {step} of {total}` |
| value        | Override the bar percentage (0-100)            | `number`    | -        | `step / total * 100`     |
| hideProgress | Hide the bar and label, keeping the actions    | `boolean`   | -        | `false`                  |
| startAction  | Rendered before the bar (close / back button)  | `ReactNode` | -        | -                        |
| endAction    | Rendered after the label, pushed to the right  | `ReactNode` | -        | -                        |
