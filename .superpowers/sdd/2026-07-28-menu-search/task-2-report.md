# Task 2 Report: Add search bar and search logic to Menu

## What was done

1. Added `searchQuery` state after `activeCategory`
2. Replaced filter logic — checks `searchQuery` first, falls back to category filter
3. Added search input JSX with search icon, input field, and clear button between header and tabs
4. Passed `showCategory={searchQuery.trim().length > 0}` to `MenuItemCard`
5. Updated empty state to show "Menu tidak ditemukan" when searching
6. Updated tab `onClick` to also clear `searchQuery`

## Build output

```
> markas-gorgom@0.1.0 build
> next build

▲ Next.js 16.2.11 (Turbopack)

  Creating an optimized production build ...
✓ Compiled successfully in 3.0s
  Running TypeScript ...
  Finished TypeScript in 3.9s ...
  Collecting page data using 7 workers ...
  Generating static pages using 7 workers (0/6) ...
  Generating static pages using 7 workers (1/6)
  Generating static pages using 7 workers (2/6)
  Generating static pages using 7 workers (4/6)
✓ Generating static pages using 7 workers (6/6) in 1078ms
  Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /robots.txt
└ ○ /sitemap.xml


○  (Static)  prerendered as static content
```

## Concerns

None
