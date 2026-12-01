'use client';

import { type ReactElement } from 'react';

import { useSortable } from '@dnd-kit/react/sortable';

import { type SortableItemRenderProps, type SortableId } from './type';

interface SortableItemProps {
  id: SortableId;
  index: number;
  disabled: boolean;
  children: (props: SortableItemRenderProps) => ReactElement | null;
}

export function SortableItem(props: SortableItemProps): ReactElement | null {
  const { id, index, disabled, children } = props;
  const { ref, handleRef, isDragging, isDropping } = useSortable({
    id,
    index,
    disabled,
  });

  return children({ ref, handleRef, index, isDragging, isDropping });
}
