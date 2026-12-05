# Module 4. Functions, map, sort, and pages

These are the ideas the live page needs. The examples below are small and generic. They are not the catalog solution. Read the real files and write the catalog yourself.

## A function

A function is a block of work with a name. You call it, and it can give a value back.

```jsx
function label(title) {
  return title.toUpperCase();
}

label("Arrow");
```

`MovieRow` is a function. `App` calls it once for each show and passes that show in as `movie`.

## map

`map` walks a list and builds a new list of the same length. It does not change the original list.

`PaginationBar` already does this. It turns the page numbers into buttons:

```jsx
{pages.map((number) => (
  <button key={number} type="button" onClick={() => onPage(number)}>
    {number}
  </button>
))}
```

`key` tells React which button is which when the list changes. The live table needs the same idea: one row component for each show, with a stable key.

## sort

`sort` puts items in an order. Name order compares titles. Rating order compares numbers, highest first. Sort a copy of the list. If you sort the original, other parts of the page see the list change under them.

The Name and Rating buttons in `CatalogToolbar` only store which order was chosen. The ordered list is still yours to produce.

## Pages of 10

`PAGE_SIZE` is 10. One hundred shows make 10 pages. Page 1 is items 0 through 9. Page 2 is items 10 through 19. The page buttons call `onPage` with the number that was clicked. `PaginationBar` already draws those buttons. The slice that chooses which ten shows to pass in is still yours.

Previous is disabled on page 1. Next is disabled on the last page.

## forEach

`forEach` walks a list to do something with each item, such as counting. It does not build a new list. `map` builds a new list. Use `forEach` when you are counting genres, and `map` when you are building rows.

## async, await, and throw

A network request takes time. `async` marks a function that can wait. `await` pauses that function until the request finishes. `throw` reports a failure. `ErrorNote` already shows whatever message you put in `error`. A failed request should reach that note instead of crashing the page.

## What to write down

For every gap you close, add an entry to `WORK_LOG.md`:

- what was missing
- what you added
- why
- how you checked it
