# Work log

Fill this in  after the live page matches the screenshots. One entry for every gap you closed. Write what you found.

## Entry

- What was missing:
  - The live catalog was not fetched or mapped.
  - Sorting, pagination, table rows, and genre counts were not implemented.
  - Add and edit submissions were placeholders.
  - API and optional show fields were not guarded.
- What I added:
  - TVMaze API loading and normalization with a mounted-root and HTTP/response guard.
  - Name/rating sorting, ten-row paging, live table rendering, and genre counts.
  - Add and edit state updates with validation and page reset behavior.
  - Safe fallbacks for missing genres, summaries, titles, and poster fields.
- Why that was the right change:
  - These changes complete the live catalog flow and prevent incomplete API or form data from crashing React rendering.
- How I checked it:
  - Ran `npm run build` after implementation.
