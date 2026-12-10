import { type StackProps } from '@mui/material';
import { type ReactNode } from 'react';

export interface StepProgressProps extends Omit<StackProps, 'children'> {
  /** Current step, 1-based. */
  step: number;
  /** Total number of steps. */
  total: number;
  /** Text shown next to the bar and used as its accessible name. Defaults to "Step {step} of {total}". */
  label?: string;
  /** Override the bar percentage (0-100). Defaults to `step / total * 100`. */
  value?: number;
  /** Hide the bar and label, keeping the start/end actions. */
  hideProgress?: boolean;
  /** Rendered before the bar, typically a close or back button. */
  startAction?: ReactNode;
  /** Rendered after the label, typically a close button. */
  endAction?: ReactNode;
}
