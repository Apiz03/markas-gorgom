# Task 1 Report — MenuItemCard category badge

## What I did

1. Added `showCategory?: boolean` to `MenuItemCardProps` interface
2. Destructured `showCategory` and `category` in the component parameters
3. Added a conditional category badge (`<span>`) after the price span, visible only when `showCategory` is true
4. Ran `npm run build` — no errors

## Build output

```
> markas-gorgom@0.1.0 build
> next build

⚠ Warning: Next.js inferred your workspace root, but it may not be correct.
 We detected multiple lockfiles and selected the directory of C:\Users\HAFIDZ\package-lock.json as the root directory.
 To silence this warning, set `turbopack.root` in your Next.js config, or consider removing one of the lockfiles if it's not needed.
   See https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack#root-directory for more information.
 Detected additional lockfiles:
   * C:\Users\HAFIDZ\OneDrive\markas-gorgom\package-lock.json

▲ Next.js 16.2.11 (Turbopack)

  Creating an optimized production build ...
✓ Compiled successfully in 4.2s
  Running TypeScript ...
  Finished TypeScript in 4.4s ...
  Collecting page data using 7 workers ...
  Generating static pages using 7 workers (0/6) ...
  Generating static pages using 7 workers (1/6) 
  Generating static pages using 7 workers (2/6) 
  Generating static pages using 7 workers (4/6) 
✓ Generating static pages using 7 workers (6/6) in 1071ms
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
