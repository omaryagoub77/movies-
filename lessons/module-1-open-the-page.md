# Module 1. Open the page

Marquee is a React app made of small files. Each file has one job. A function is a named piece of work. A component is a function that returns the markup for one part of the page.

## How the page starts

1. `index.html` is the empty page. It has one element, `div#root`, and it loads `src/main.jsx`.
2. `src/main.jsx` finds that element and renders `App`.
3. `src/App.jsx` is the function that assembles the page. It calls the other components and passes data into them.

Run it with:

```bash
npm install
npm run dev
```

The address is usually `http://localhost:5175`.

## What you should see first

Three sample shows, with posters and descriptions. Under them, the live table is still waiting. That empty live table is the work.
