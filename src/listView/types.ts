import type { ReactNode } from 'react';

/**
 * A single card "slot" that can either read a field off the row data
 * (optionally formatted) or be a fully custom render function.
 */
export type ListViewSlot<T> =
  | {
      field: keyof T & string;
      header?: string;
      valueFormatter?: (value: unknown, data: T) => string;
    }
  | ((data: T) => ReactNode);

/**
 * Configuration describing how to map a row of data `T` onto a list-view
 * card. This is the only thing a consumer needs to provide to plug the
 * `listView` module into a new dataset - no changes to AG Grid or to this
 * module are required.
 */
export interface ListViewConfig<T> {
  /** Rendered prominently at the top of the card. Required. */
  title: ListViewSlot<T>;
  /** Rendered top-right of the card, in a muted style. Optional. */
  secondary?: ListViewSlot<T>;
  /** Rendered as stacked label/value lines below the title. */
  tertiary?: ListViewSlot<T>[];
  /** Height (px) of each card row. Defaults to 120. */
  cardHeight?: number;
  /** Optional extra class name applied to the card root element. */
  className?: string;
}
