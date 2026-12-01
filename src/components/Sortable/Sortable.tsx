'use client';

import { type ReactElement } from 'react';

import {
  RestrictToHorizontalAxis,
  RestrictToVerticalAxis,
} from '@dnd-kit/abstract/modifiers';
import {
  PointerActivationConstraints,
  PointerSensor,
  type Sensors,
} from '@dnd-kit/dom';
import { DragDropProvider } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';

import { SortableItem } from './SortableItem';
import { type SortableProps } from './type';

const MOUSE_DISTANCE = 8;
const TOUCH_DELAY = 200;
const TOUCH_TOLERANCE = 5;

// Module-level so the provider receives stable references across renders.
const sensors = (defaults: Sensors): Sensors => [
  ...defaults.filter((sensor) => sensor !== PointerSensor),
  PointerSensor.configure({
    activationConstraints(event) {
      if (event.pointerType === 'touch') {
        return [
          new PointerActivationConstraints.Delay({
            value: TOUCH_DELAY,
            tolerance: { x: TOUCH_TOLERANCE, y: TOUCH_TOLERANCE },
          }),
        ];
      }
      return [
        new PointerActivationConstraints.Distance({ value: MOUSE_DISTANCE }),
      ];
    },
  }),
];

const VERTICAL_MODIFIERS = [RestrictToVerticalAxis];
const HORIZONTAL_MODIFIERS = [RestrictToHorizontalAxis];

function getModifiers(axis: SortableProps<unknown>['axis']) {
  if (axis === 'vertical') return VERTICAL_MODIFIERS;
  if (axis === 'horizontal') return HORIZONTAL_MODIFIERS;
  return undefined;
}

function reorder<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

/**
 * Sortable list built on `@dnd-kit/react`. It renders no wrapper element:
 * layout is controlled by the elements returned from `renderItem`.
 */
export function Sortable<T>(props: SortableProps<T>): ReactElement {
  const {
    items,
    getId,
    onChange,
    renderItem,
    disabled = false,
    axis,
    onDragStart,
    onDragEnd,
  } = props;

  return (
    <DragDropProvider
      sensors={sensors}
      modifiers={getModifiers(axis)}
      onDragStart={() => onDragStart?.()}
      onDragEnd={(event) => {
        const { canceled, operation } = event;
        onDragEnd?.({ canceled });
        if (canceled) return;

        const { source } = operation;
        if (!isSortable(source)) return;

        const { initialIndex, index } = source;
        if (initialIndex !== index) {
          onChange(reorder(items, initialIndex, index));
        }
      }}
    >
      {items.map((item, index) => {
        const id = getId(item);
        return (
          <SortableItem key={id} id={id} index={index} disabled={disabled}>
            {(renderProps) => renderItem(item, renderProps) as ReactElement}
          </SortableItem>
        );
      })}
    </DragDropProvider>
  );
}
