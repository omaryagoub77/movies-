# Marquee integration lab

The page you can open now is a static show table. Three sample shows are written into the JSX, with posters and descriptions. The live table is empty on purpose.

The lessons are in `lessons/`:

1. [Open the page](lessons/module-1-open-the-page.md)
2. [The finished screens](lessons/module-2-the-screens.md)
3. [How the files fit together](lessons/module-3-the-files.md)
4. [Functions, map, sort, and pages](lessons/module-4-functions-map-sort-pages.md)

Do this yourself. Do not paste the project into an AI. The missing work is split across files so you have to read the page, then research and write the code.

## Setup

Install Node.js 18 or newer, then in this folder run:

```bash
npm install
npm run dev
```

Open the local address Vite prints. It is usually `http://localhost:5175`.

## What you have to research

Use the free TVMaze API. Find the endpoint yourself. Read its documentation and match the live rows to the sample rows already on the page.

You need to practice these yourself:

- `async` / `await`
- `useEffect`
- `throw`
- `map`
- `sort`
- `forEach`
- pages of 10

The sample rows show the fields the table already understands. The API uses different names. You decide how to turn a show from the API into that shape.

## What the finished page does

- The live table loads 100 shows when the page opens.
- Each row shows the poster, title, a short description, year, genres, and rating.
- Clicking a title shows the larger poster and the full description.
- A failed request does not crash the page. The red note shows the message.
- Name sorts A to Z. Rating sorts high to low.
- Ten shows are visible at a time, and the page buttons move through the whole list.
- Genre counts appear after the shows load.
- Add puts a new show at the top, including its description and poster.
- Edit changes that show’s title, rating, and description, and keeps its poster.

The API will not store new shows or edits. Keep those changes in the list on the page.

The lab does not tell you which file to open. Read the page, find what is still empty, and write that code yourself.

## Your notes

When the page matches the screenshots, fill in `WORK_LOG.md` in your own words. One entry for every gap you closed:

- what was missing
- what you added
- why that change was needed
- how you checked it

## Finished page

Match these screens.

### Live table, sorted by name

One hundred shows are loaded. Ten are on the page. Each row has a poster, a title, a short description, the year, the genres, and the rating. Genre counts sit above the table. Name is the selected sort.

![Live table, sorted by name](assignment/expected-output/01-live-table.png)

### Full poster and description

Clicking a title opens that show on the page: the large poster, the year, runtime, status, language, genres, rating, and the full description.

![Full poster and description](assignment/expected-output/02-full-record.png)

### Page 2

The page buttons move through the hundred shows, ten at a time. Page 2 continues the name sort.

![Page 2 of the list](assignment/expected-output/03-page-two.png)

### Sorted by rating

Rating puts the highest scores first. The genre counts stay. The same ten-per-page buttons still move through the list.

![Same list sorted by rating](assignment/expected-output/04-rating.png)