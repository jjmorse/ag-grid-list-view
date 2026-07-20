import { AgGridReact } from 'ag-grid-react';
import { themeQuartz } from 'ag-grid-community';
import { useListView, ListViewToggle } from './listView';
import type { ListViewConfig } from './listView';
import { games } from './data/games';
import type { Game } from './data/games';
import { gameColumns, formatUnitsSold, formatRating } from './gameColumns';
import styles from './App.module.css';

const listViewConfig: ListViewConfig<Game> = {
  title: { field: 'name' },
  secondary: { field: 'console' },
  tertiary: [
    { field: 'year', header: 'Year' },
    { field: 'genre', header: 'Genre' },
    { field: 'publisher', header: 'Publisher' },
    {
      field: 'unitsSoldM',
      header: 'Units Sold',
      valueFormatter: (value) => formatUnitsSold(value as number),
    },
    { field: 'rating', header: 'Rating', valueFormatter: (value) => formatRating(value as number) },
  ],
  cardHeight: 128,
};

function App() {
  const { viewMode, setViewMode, gridProps } = useListView<Game>(listViewConfig);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Top Video Games</h1>
          <p className={styles.subtitle}>30 years of best-selling titles across consoles</p>
        </div>
        <ListViewToggle value={viewMode} onChange={setViewMode} />
      </header>
      <div className={styles.gridContainer}>
        <AgGridReact<Game> rowData={games} columnDefs={gameColumns} theme={themeQuartz} {...gridProps} />
      </div>
    </div>
  );
}

export default App;
