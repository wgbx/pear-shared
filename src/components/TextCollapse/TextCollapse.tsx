'use client';

import { IconButton, Typography, styled } from '@mui/material';
import { DownLine, UpLine } from '@mingcute/react';
import { useMemoizedFn } from 'ahooks';
import {
  type MouseEvent,
  type ReactElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { type TextCollapseProps } from './type';

const ELLIPSIS_SX = {
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  minWidth: 0,
  overflow: 'hidden',
  wordBreak: 'normal',
  overflowWrap: 'anywhere',
} as const;

const Container = styled(Typography)({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  minWidth: 0,
});

const ClampedText = styled('span')({
  ...ELLIPSIS_SX,
  flex: 1,
});

const MeasureText = styled(ClampedText)({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  visibility: 'hidden',
});

const ToggleButton = styled(IconButton)({
  flexShrink: 0,
  width: '0.875rem',
  height: '0.875rem',
  padding: 0,
  fontSize: '0.875rem',
});

function isOverflowing(element: HTMLElement): boolean {
  return (
    element.scrollHeight > element.clientHeight ||
    element.scrollWidth > element.clientWidth
  );
}

/** Measures overflow, then expands the text in place instead of showing a tooltip. */
export function TextCollapse({
  children,
  lines = 1,
  toggleOnTextClick = true,
  expandLabel = 'Expand',
  collapseLabel = 'Collapse',
  slotProps,
}: TextCollapseProps): ReactElement {
  const textId = useId();
  const measureRef = useRef<HTMLSpanElement>(null);
  const [truncated, setTruncated] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const canToggleText = toggleOnTextClick && truncated;
  const Chevron = expanded ? UpLine : DownLine;

  const handleToggle = useMemoizedFn((event: MouseEvent) => {
    event.stopPropagation();
    setExpanded((previous) => !previous);
  });

  const updateTruncated = useMemoizedFn(() => {
    const element = measureRef.current;
    if (!element) return;
    const next = isOverflowing(element);
    setTruncated((previous) => (previous === next ? previous : next));
    if (!next) setExpanded(false);
  });

  useLayoutEffect(() => {
    updateTruncated();
    const element = measureRef.current;
    if (!element || typeof ResizeObserver === 'undefined') return;

    const resizeObserver = new ResizeObserver(updateTruncated);
    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, [children, lines, updateTruncated]);

  return (
    <Container component="span" {...slotProps?.root}>
      <MeasureText
        ref={measureRef}
        aria-hidden="true"
        sx={{ WebkitLineClamp: lines }}
      >
        {children}
      </MeasureText>
      <ClampedText
        id={textId}
        data-expandable-text={canToggleText || undefined}
        onClick={canToggleText ? handleToggle : undefined}
        sx={{
          WebkitLineClamp: expanded ? 'unset' : lines,
          cursor: canToggleText ? 'pointer' : undefined,
        }}
      >
        {children}
      </ClampedText>
      {truncated ? (
        <ToggleButton
          color="inherit"
          aria-label={expanded ? collapseLabel : expandLabel}
          {...slotProps?.toggleButton}
          aria-expanded={expanded}
          aria-controls={textId}
          onClick={handleToggle}
        >
          <Chevron size="0.875rem" />
        </ToggleButton>
      ) : null}
    </Container>
  );
}

TextCollapse.displayName = 'TextCollapse';
