import { LinearProgress, Stack, styled, Typography } from '@mui/material';
import { type ReactElement } from 'react';

import type { StepProgressProps } from './type';

const StepProgressRoot = styled(Stack, {
  name: 'StepProgress',
  slot: 'root',
})(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(0, 2),
  height: 48,
  flexShrink: 0,
}));

const StepProgressBar = styled(LinearProgress, {
  name: 'StepProgress',
  slot: 'bar',
})(({ theme }) => ({
  flex: 1,
  height: 6,
  borderRadius: theme.spacing(1.25),
  backgroundColor: theme.palette.shades[100],
  '& .MuiLinearProgress-bar': {
    backgroundColor: theme.palette.green[600],
    borderRadius: theme.spacing(1.25),
  },
}));

const StepProgressLabel = styled(Typography, {
  name: 'StepProgress',
  slot: 'label',
})(({ theme }) => ({
  fontSize: '0.75rem',
  color: theme.palette.shades[500],
  flexShrink: 0,
}));

const StepProgressEnd = styled('div', {
  name: 'StepProgress',
  slot: 'end',
})(() => ({
  marginLeft: 'auto',
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
}));

export function StepProgress({
  step,
  total,
  label = `Step ${step} of ${total}`,
  value,
  hideProgress = false,
  startAction,
  endAction,
  ...restProps
}: StepProgressProps): ReactElement {
  const percent = Math.min(
    100,
    Math.max(0, value ?? (total > 0 ? (step / total) * 100 : 0)),
  );

  return (
    <StepProgressRoot {...restProps}>
      {startAction}
      {hideProgress ? null : (
        <>
          <StepProgressBar
            variant="determinate"
            value={percent}
            aria-label={label}
          />
          <StepProgressLabel>{label}</StepProgressLabel>
        </>
      )}
      {endAction ? <StepProgressEnd>{endAction}</StepProgressEnd> : null}
    </StepProgressRoot>
  );
}
