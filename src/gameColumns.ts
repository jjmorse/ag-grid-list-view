import type { ColDef } from 'ag-grid-community';
import type { Game } from './data/games';

export function formatUnitsSold(unitsSoldM: number): string {
  return `${unitsSoldM.toFixed(1)}M`;
}

export function formatRating(rating: number): string {
  return `${rating}/100`;
}

export const gameColumns: ColDef<Game>[] = [
  { field: 'name', headerName: 'Name', sortable: true, filter: true, flex: 2, minWidth: 200 },
  { field: 'console', headerName: 'Console', sortable: true, filter: true, flex: 1, minWidth: 130 },
  { field: 'year', headerName: 'Year', sortable: true, filter: true, width: 100 },
  { field: 'genre', headerName: 'Genre', sortable: true, filter: true, flex: 1, minWidth: 140 },
  { field: 'publisher', headerName: 'Publisher', sortable: true, filter: true, flex: 1, minWidth: 140 },
  {
    field: 'unitsSoldM',
    headerName: 'Units Sold',
    sortable: true,
    filter: true,
    width: 120,
    valueFormatter: (params) => (params.value == null ? '' : formatUnitsSold(params.value)),
  },
  {
    field: 'rating',
    headerName: 'Rating',
    sortable: true,
    filter: true,
    width: 100,
    valueFormatter: (params) => (params.value == null ? '' : formatRating(params.value)),
  },
];
