# AG Grid List View Demo

A small React + TypeScript + Vite demo that switches an [AG Grid](https://www.ag-grid.com/)
between a full **tabular view** and a **list (mobile) card view** over the same
dataset — analogous to the List View feature on MUI X Data Grid, but for AG Grid.

The list view is implemented as a **reusable, dataset-agnostic module** built
entirely on public AG Grid APIs (full-width rows). **No AG Grid library files are
modified.** It uses **AG Grid Community** only and the new Theming API
(`themeQuartz`).

The sample dataset is "top video games across different consoles over the past 30
years."

## Getting started

```bash
npm install
npm run dev      # start the Vite dev server
npm run build    # type-check (tsc) + production build
npm run preview  # preview the production build
```

Then open the URL printed by Vite (default http://127.0.0.1:5173/).

## Using the grid

- Use the **Table / List** toggle in the header to switch views manually.
- The view also **auto-switches** based on viewport width: below the breakpoint
  (default `768px`) it suggests the **list** view, above it suggests **table**.
- **Override semantics (Option B):** a manual choice is sticky and wins until the
  viewport next *crosses* the breakpoint, at which point the responsive suggestion
  takes over again.
- Sorting and filtering work in both views (full-width rows are a render-time
  feature; the underlying data model is unchanged).

## How it works

In list mode, the module uses AG Grid's full-width row APIs:

- `isFullWidthRow` returns `true` for every row.
- `fullWidthCellRenderer` draws a card per row (full-width renderer params carry no
  column/value, so the card reads values from `params.data` by field).
- `getRowHeight` returns the card height in list mode, default otherwise.

The `columnDefs` are identical across modes, so nothing about the data model
changes when toggling.

## Reusing the `listView` module

The module under [`src/listView/`](src/listView) is dataset-agnostic and
plug-and-play. All demo-specific details live in [`src/`](src) (data, columns,
config). Public API:

- `useListView<T>(config, options?)` — manages the `'table' | 'list'` view mode and
  returns `{ viewMode, setViewMode, gridProps }`. Spread `gridProps` onto
  `<AgGridReact>`.
- `ListViewToggle` — a small controlled Table/List segmented switch.
- `ListViewCardRenderer` — the full-width cell renderer (wired up automatically via
  `gridProps`).
- `ListViewConfig<T>` — the config type describing how to project a row onto a card.

### Config shape

A `ListViewConfig<T>` maps a row of data onto card "slots":

- `title` (required) — rendered prominently at the top of the card.
- `secondary` (optional) — rendered top-right, in a muted style.
- `tertiary` (optional) — an array of stacked label/value lines.
- `cardHeight` (optional) — height in px for each card row (default `120`).
- `className` (optional) — extra class name on the card root.

Each slot is either a field descriptor
`{ field, header?, valueFormatter? }` or a custom render function
`(data) => ReactNode`.

### Example

```tsx
import { AgGridReact } from 'ag-grid-react';
import { themeQuartz } from 'ag-grid-community';
import { useListView, ListViewToggle } from './listView';
import type { ListViewConfig } from './listView';

const config: ListViewConfig<Game> = {
  title: { field: 'name' },
  secondary: { field: 'console' },
  tertiary: [
    { field: 'year', header: 'Year' },
    { field: 'genre', header: 'Genre' },
    { field: 'unitsSoldM', header: 'Units Sold', valueFormatter: (v) => `${v}M` },
  ],
  cardHeight: 128,
};

function App() {
  const { viewMode, setViewMode, gridProps } = useListView<Game>(config);
  return (
    <>
      <ListViewToggle value={viewMode} onChange={setViewMode} />
      <AgGridReact<Game>
        rowData={games}
        columnDefs={gameColumns}
        theme={themeQuartz}
        {...gridProps}
      />
    </>
  );
}
```

You can change the breakpoint via the hook options:
`useListView(config, { breakpoint: 640 })`.

## Project structure

```
src/
  listView/                  # reusable, dataset-agnostic module
    types.ts                 # ListViewConfig / slot types
    ListViewCardRenderer.tsx # full-width cell renderer
    useListView.ts           # view-mode hook (manual + responsive, Option B)
    ListViewToggle.tsx       # Table/List switch
    listView.module.css      # card styles
    index.ts                 # public API barrel
  data/games.ts              # demo dataset + Game type
  gameColumns.ts             # AG Grid column defs + formatters
  App.tsx                    # demo wiring (grid + toggle + config)
  main.tsx                   # entry; registers AllCommunityModule
plan/PLAN.md                 # implementation plan
```

## Notes

- Requires module registration once at startup:
  `ModuleRegistry.registerModules([AllCommunityModule])` (see
  [`src/main.tsx`](src/main.tsx)).
- Uses the Theming API (`themeQuartz`) rather than legacy CSS theme imports.
