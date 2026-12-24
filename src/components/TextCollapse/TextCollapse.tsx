'use client';

import {
  Collapse as MuiCollapse,
  IconButton,
  type SxProps,
  type Theme,
  Typography,
  styled,
} from '@mui/material';
import { DownLine } from '@mingcute/react';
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

const AnimatedText = styled(MuiCollapse)({
  flex: 1,
  minWidth: 0,
  '@media (prefers-reduced-motion: reduce)': {
    transitionDuration: '0ms !important',
  },
});

const ToggleButton = styled(IconButton)({
  flexShrink: 0,
  width: '0.875rem',
  height: '0.875rem',
  padding: 0,
  fontSize: '0.875rem',
});

const ChevronContainer = styled('span')({
  display: 'inline-flex',
  width: '100%',
  height: '100%',
  transition: 'transform 200ms ease',
  '@media (prefers-reduced-motion: reduce)': {
    transitionDuration: '0ms',
  },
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
  const [isClamped, setIsClamped] = useState(true);
  const [collapsedHeight, setCollapsedHeight] = useState<number>();
  const canToggleText = toggleOnTextClick && truncated;

  const handleToggle = useMemoizedFn((event: MouseEvent) => {
    event.stopPropagation();
    const nextExpanded = !expanded;
    setExpanded(nextExpanded);
    if (nextExpanded) setIsClamped(false);
  });

  const handleEnter = useMemoizedFn(() => {
    setIsClamped(false);
  });

  const handleExited = useMemoizedFn(() => {
    setIsClamped(true);
  });

  const updateTruncated = useMemoizedFn(() => {
    const element = measureRef.current;
    if (!element) return;
    const next = isOverflowing(element);
    const nextCollapsedHeight = element.clientHeight;
    setCollapsedHeight((previous) =>
      previous === nextCollapsedHeight ? previous : nextCollapsedHeight,
    );
    setTruncated((previous) => (previous === next ? previous : next));
    if (!next) {
      setExpanded(false);
      setIsClamped(true);
    }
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

  const textNode = (
    <ClampedText
      id={textId}
      data-expandable-text={canToggleText || undefined}
      onClick={canToggleText ? handleToggle : undefined}
      sx={{
        WebkitLineClamp: isClamped ? lines : 'unset',
        cursor: canToggleText ? 'pointer' : undefined,
      }}
    >
      {children}
    </ClampedText>
  );

  return (
    <Container component="span" {...slotProps?.root}>
      <MeasureText
        ref={measureRef}
        aria-hidden="true"
        sx={{ WebkitLineClamp: lines }}
      >
        {children}
      </MeasureText>
      {truncated && collapsedHeight !== undefined ? (
        <AnimatedText
          in={expanded}
          collapsedSize={collapsedHeight}
          timeout={200}
          onEnter={handleEnter}
          onExited={handleExited}
        >
          {textNode}
        </AnimatedText>
      ) : (
        textNode
      )}
      {truncated ? (
        <ToggleButton
          color="inherit"
          aria-label={expanded ? collapseLabel : expandLabel}
          {...slotProps?.toggleButton}
          aria-expanded={expanded}
          aria-controls={textId}
          onClick={handleToggle}
        >
          <ChevronContainer
            sx={
              [
                { transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' },
                ...(Array.isArray(slotProps?.icon?.sx)
                  ? slotProps.icon.sx
                  : [slotProps?.icon?.sx ?? {}]),
              ] as SxProps<Theme>
            }
          >
            <DownLine size="100%" />
          </ChevronContainer>
        </ToggleButton>
      ) : null}
    </Container>
  );
}

TextCollapse.displayName = 'TextCollapse';
