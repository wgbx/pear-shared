import { type ReactNode, type Ref } from 'react';

export type SortableId = string | number;

/** Restrict dragging to one axis. Omit for free movement (e.g. grids). */
export type SortableAxis = 'vertical' | 'horizontal';

/** State and refs handed to `renderItem` for each sortable item. */
export interface SortableItemRenderProps {
  /** Attach to the element that should move and act as the drop target. */
  ref: Ref<Element>;
  /** Attach to a child element to make only that element start the drag. */
  handleRef: Ref<Element>;
  /** Current index of the item in the list. */
  index: number;
  /** Whether this item is being dragged. */
  isDragging: boolean;
  /** Whether the item is playing its drop animation. */
  isDropping: boolean;
}

export interface SortableProps<T> {
  items: T[];
  /** Returns the unique, stable id of an item. */
  getId: (item: T) => SortableId;
  /** Called with the reordered list after a drag completes (not on cancel). */
  onChange: (items: T[]) => void;
  renderItem: (item: T, props: SortableItemRenderProps) => ReactNode;
  /** Disables dragging and dropping for every item. */
  disabled?: boolean;
  axis?: SortableAxis;
  onDragStart?: () => void;
  onDragEnd?: (info: { canceled: boolean }) => void;
}
