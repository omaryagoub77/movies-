# Module 3. How the files fit together

Read this as a map of the app. It tells you what each part is for. It does not contain the missing request, the missing sort, or the missing page slice. You still research those and write them.

## The flow

`App` asks three hooks for data, then hands pieces of that data to components.

```text
useCatalog  ->  the list, or nothing yet
useSort     ->  that list in the chosen order
usePaging   ->  the ten rows for the current page
```

`loaded` is true only when the catalog is an array. Until then, `StaticPreview` shows the three sample rows and the live table stays empty.

## Files that already draw the page

| File | Function | What it does now |
| --- | --- | --- |
| `src/main.jsx` | `createRoot(...).render` | Starts React in `#root` |
| `src/App.jsx` | `App` | Builds the page and holds which show is open or being edited |
| `src/components/AppShell.jsx` | `AppShell` | The outer wrapper |
| `src/components/SiteHeader.jsx` | `SiteHeader` | The dark Marquee bar |
| `src/components/SiteFooter.jsx` | `SiteFooter` | The line under the page |
| `src/components/StaticPreview.jsx` | `StaticPreview` | The three sample rows |
| `src/components/MovieRow.jsx` | `MovieRow` | One row: poster, title, short description, year, genres, rating, Edit |
| `src/components/MovieDetail.jsx` | `MovieDetail` | The large poster and the full description |
| `src/components/Poster.jsx` | `Poster` | The image, or the first letter when there is no image |
| `src/components/TableHead.jsx` | `TableHead` | The column names |
| `src/components/CatalogToolbar.jsx` | `CatalogToolbar` | The Name and Rating buttons |
| `src/components/PaginationBar.jsx` | `PaginationBar` | Previous, the page numbers, and Next |
| `src/components/ErrorNote.jsx` | `ErrorNote` | The red message |
| `src/content/sampleRows.jsx` | `SAMPLE_ROWS` | The three shows written into the page |
| `src/content/pageSize.jsx` | `PAGE_SIZE` | The number 10 |
| `src/styles/global.css` |  | Color, type, table, poster, and page buttons |

## Files that are waiting for your code

Open them. Compare them with the screens in module 2. Write the missing work yourself.

| File | Function you will meet |
| --- | --- |
| `src/state/loadCatalog.jsx` | `loadCatalog` |
| `src/state/useCatalog.jsx` | `useCatalog` |
| `src/state/useSort.jsx` | `useSort` |
| `src/state/usePaging.jsx` | `usePaging` |
| `src/components/CatalogTable.jsx` | `CatalogTable` |
| `src/components/CategoryStats.jsx` | `CategoryStats` |
| `src/components/MovieForm.jsx` | `MovieForm`, `addMovie` |
| `src/components/EditDialog.jsx` | `EditDialog`, `saveMovie` |

A show on this page uses `id`, `title`, `year`, `genres`, `rating`, `image`, `imageLarge`, `summary`, `runtime`, `status`, and `language`. The sample rows already use that shape. The API uses different names. You decide how to turn one into the other.
