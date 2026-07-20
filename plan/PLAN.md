# Plan: AG Grid List/Table Toggle Demo

## Goal

A small demo application that showcases switching AG Grid between a full **tabular
view** and a **list (mobile) card view** over the same dataset — analogous to the
List View feature on MUI X Data Grid, but for AG Grid. The list view is delivered
as a **reusable, plug-and-play module** built entirely on top of public AG Grid
APIs. **No AG Grid library files are modified in any way.**

The sample dataset is "top video games across different consoles over the past 30
years."

## Confirmed decisions

- **Framework:** React + TypeScript
- **Tooling:** Vite
- **AG Grid edition:** Community only (full-width rows are a free feature)
- **Toggle behavior:** Manual toggle **and** automatic switch to the list view
  below a screen-width breakpoint.
- **Override semantics (Option B):** The breakpoint sets a *suggested* view mode.
  A user's manual choice wins until the next time the viewport **crosses** the
  breakpoint, at which point the responsive suggestion takes over again.
- **Theme:** `themeQuartz` (new AG Grid Theming API).
- **List card layout (this demo):** game title prominent; console shown as a
  secondary element in the top-right; all remaining fields as tertiary lines.
- **Reusability:** The list view is a configurable module. Consumers map their
  columns into card "slots" via a config object. It must be plug-and-play for any
  dataset and must not require changes to AG Grid itself.

## Core technique

- A `viewMode` state: `'table' | 'list'`.
- **List mode:** `isFullWidthRow` returns `true` for all rows, and a
  `fullWidthCellRenderer` draws a card for each row.
- Full-width cell renderer params carry **no** column/value — the card reads
  values from `params.data` by field. This is what makes the module generic and
  config-driven.
- `getRowHeight` returns the card height in list mode; default height in table mode.
- `columnDefs` are identical across modes, so sorting/filtering continue to work
  (full width is a render-time feature only).

## Reusable module API (`src/listView/`)

- **`types.ts`** — `ListViewConfig` describing card slots:
  - `title`, optional `secondary` (rendered top-right), and `tertiary: []` lines.
  - Each slot is `{ field, valueFormatter?, header? }` or a custom render function
    receiving the row `data`.
  - Optional `cardHeight`, `className`.
- **`ListViewCardRenderer.tsx`** — full-width cell renderer. Reads `data` by field,
  applies formatters, and renders title / top-right secondary / tertiary rows.
  Styled with a CSS module.
- **`useListView.ts`** — hook that:
  - Manages `viewMode` with manual override and responsive auto-switch
    (`matchMedia`, breakpoint configurable, default `768px`).
  - Implements Option B override semantics (manual choice sticky until the next
    breakpoint crossing).
  - Returns `{ viewMode, setViewMode, gridProps }` where `gridProps` is spread onto
    `<AgGridReact>`: `{ isFullWidthRow, fullWidthCellRenderer,
    fullWidthCellRendererParams, getRowHeight }`.
- **`ListViewToggle.tsx`** — small segmented Table/List switch (optional UI helper).
- **`listView.module.css`** — card styling.
- **`index.ts`** — barrel exports.

## Demo app (`src/`)

- **`data/games.ts`** — ~20–30 typed rows: `name`, `console`, `year`, `genre`,
  `publisher`, `unitsSoldM`, `rating`.
- **`gameColumns.ts`** — AG Grid `ColDef[]` with value formatters (units, rating).
- **`App.tsx`** — `AgGridReact` + toggle; wires `useListView` with a games-specific
  config: `name` → title, `console` → secondary, remaining fields → tertiary.
- **`main.tsx`, `index.html`, styles** — app shell.
- Register `AllCommunityModule` via `ModuleRegistry` once; apply `themeQuartz`.

## Build steps

1. Scaffold Vite React-TS project (`package.json`, `tsconfig*.json`,
   `vite.config.ts`, `index.html`, `src/main.tsx`). Add deps `ag-grid-react`,
   `ag-grid-community`. *(blocks all)*
2. Register `AllCommunityModule` via `ModuleRegistry`; select `themeQuartz`.
   *(depends 1)*
3. Build the reusable `listView` module (types, renderer, hook, toggle, CSS,
   barrel). *(parallel with 4)*
4. Build demo data + column defs. *(parallel with 3)*
5. Wire `App.tsx` (grid + toggle + config) and responsive CSS. *(depends 3, 4)*
6. Style list cards (title / secondary / tertiary). *(depends 3)*

## Files to create

- `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`,
  `index.html`, `src/main.tsx`, `src/App.tsx`, `src/App.module.css`
- `src/listView/{types.ts, ListViewCardRenderer.tsx, useListView.ts,
  ListViewToggle.tsx, listView.module.css, index.ts}`
- `src/data/games.ts`, `src/gameColumns.ts`

## Verification

1. `npm run dev` — grid loads with game data in table mode.
2. Clicking the toggle flips rows into full-width list cards and back.
3. Narrowing the browser below the breakpoint auto-switches to list; widening
   reverts — respecting Option B override semantics.
4. Sorting/filtering a column in table mode persists into the list ordering.
5. `npm run build` + `tsc` pass with no type errors.
6. No files under `node_modules/ag-grid*` are edited (module uses public APIs only).

## Constraints for the implementer

- Do **not** modify AG Grid library files. Use only public AG Grid React APIs.
- Keep the `listView` module dataset-agnostic; all demo specifics live in `src/`
  (data, columns, config), not in the module.
- Prefer the new Theming API (`themeQuartz`) over legacy CSS theme imports.
- Keep it minimal — no extra features beyond what this plan describes.
