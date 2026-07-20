import type { ViewMode } from './useListView';
import styles from './listView.module.css';

export interface ListViewToggleProps {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

/**
 * A small, controlled segmented switch for choosing between the `'table'`
 * and `'list'` view modes.
 */
export function ListViewToggle({ value, onChange }: ListViewToggleProps) {
  return (
    <div className={styles.toggle} role="group" aria-label="View mode">
      <button
        type="button"
        className={value === 'table' ? styles.toggleButtonActive : styles.toggleButton}
        aria-pressed={value === 'table'}
        onClick={() => onChange('table')}
      >
        Table
      </button>
      <button
        type="button"
        className={value === 'list' ? styles.toggleButtonActive : styles.toggleButton}
        aria-pressed={value === 'list'}
        onClick={() => onChange('list')}
      >
        List
      </button>
    </div>
  );
}
