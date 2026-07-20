import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GetRowHeight, IsFullWidthRow } from 'ag-grid-community';
import type { ListViewConfig } from './types';
import { ListViewCardRenderer } from './ListViewCardRenderer';

export type ViewMode = 'table' | 'list';

export interface UseListViewOptions {
  /**
   * Viewport width (px) at and below which the responsive logic suggests
   * `'list'` mode, and above which it suggests `'table'` mode.
   * Defaults to `768`.
   */
  breakpoint?: number;
}

export interface UseListViewGridProps<T> {
  isFullWidthRow: IsFullWidthRow<T>;
  fullWidthCellRenderer: typeof ListViewCardRenderer;
  fullWidthCellRendererParams: { listViewConfig: ListViewConfig<T> };
  getRowHeight: GetRowHeight<T>;
}

export interface UseListViewResult<T> {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  gridProps: UseListViewGridProps<T>;
}

function suggestedModeFromMediaQuery(mql: MediaQueryList): ViewMode {
  return mql.matches ? 'list' : 'table';
}

/**
 * Manages the `'table' | 'list'` view mode for the reusable list-view
 * module, combining a manual toggle with a responsive auto-switch.
 *
 * Override semantics ("Option B"): a manual `setViewMode` call is sticky and
 * wins over the responsive suggestion until the viewport next *crosses* the
 * breakpoint, at which point the responsive suggestion takes over again.
 */
export function useListView<T>(
  config: ListViewConfig<T>,
  options: UseListViewOptions = {},
): UseListViewResult<T> {
  const breakpoint = options.breakpoint ?? 768;

  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    if (typeof window === 'undefined') {
      return 'table';
    }
    return suggestedModeFromMediaQuery(window.matchMedia(`(max-width: ${breakpoint}px)`));
  });

  // Tracks whether the current viewMode came from a manual override rather
  // than the responsive suggestion. Cleared whenever the breakpoint is
  // crossed, so the responsive suggestion regains control.
  const manualOverrideActive = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const mql = window.matchMedia(`(max-width: ${breakpoint}px)`);

    // Re-sync to the responsive suggestion whenever the breakpoint is
    // crossed (matchMedia only fires 'change' when `matches` flips), and
    // hand control back to the responsive suggestion.
    const handleChange = (event: MediaQueryListEvent) => {
      manualOverrideActive.current = false;
      setViewModeState(event.matches ? 'list' : 'table');
    };

    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, [breakpoint]);

  const setViewMode = useCallback((mode: ViewMode) => {
    manualOverrideActive.current = true;
    setViewModeState(mode);
  }, []);

  const gridProps = useMemo<UseListViewGridProps<T>>(
    () => ({
      isFullWidthRow: () => viewMode === 'list',
      fullWidthCellRenderer: ListViewCardRenderer,
      fullWidthCellRendererParams: { listViewConfig: config },
      getRowHeight: () => (viewMode === 'list' ? (config.cardHeight ?? 120) : undefined),
    }),
    [viewMode, config],
  );

  return { viewMode, setViewMode, gridProps };
}
