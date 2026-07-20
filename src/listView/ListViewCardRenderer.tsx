import type { ReactNode } from 'react';
import type { ICellRendererParams } from 'ag-grid-community';
import type { ListViewConfig, ListViewSlot } from './types';
import styles from './listView.module.css';

/**
 * Params passed to {@link ListViewCardRenderer} via `fullWidthCellRendererParams`.
 * In addition to the standard AG Grid full-width cell renderer params, the
 * `listViewConfig` describes how to project a row of data `T` onto a card.
 */
export interface ListViewCardRendererParams<T> extends ICellRendererParams<T> {
  listViewConfig: ListViewConfig<T>;
}

function resolveSlot<T>(slot: ListViewSlot<T>, data: T): ReactNode {
  if (typeof slot === 'function') {
    return slot(data);
  }
  const rawValue = data[slot.field];
  return slot.valueFormatter ? slot.valueFormatter(rawValue, data) : String(rawValue ?? '');
}

function slotHeader<T>(slot: ListViewSlot<T>): string | undefined {
  return typeof slot === 'function' ? undefined : slot.header;
}

/**
 * A dataset-agnostic full-width cell renderer that draws each row as a
 * "list view" card, driven entirely by a {@link ListViewConfig}. Intended to
 * be used as AG Grid's `fullWidthCellRenderer`.
 */
export function ListViewCardRenderer<T>(params: ListViewCardRendererParams<T>) {
  const { data, listViewConfig } = params;

  if (!data) {
    return null;
  }

  const { title, secondary, tertiary = [], className } = listViewConfig;

  return (
    <div className={[styles.card, className].filter(Boolean).join(' ')}>
      <div className={styles.headerRow}>
        <div className={styles.title}>{resolveSlot(title, data)}</div>
        {secondary && <div className={styles.secondary}>{resolveSlot(secondary, data)}</div>}
      </div>
      {tertiary.length > 0 && (
        <div className={styles.tertiaryList}>
          {tertiary.map((slot, index) => {
            const header = slotHeader(slot);
            return (
              <span className={styles.tertiaryItem} key={header ?? index}>
                {header && <span className={styles.tertiaryLabel}>{header}</span>}
                <span className={styles.tertiaryValue}>{resolveSlot(slot, data)}</span>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
