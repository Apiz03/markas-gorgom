# Menu Search Feature

**Date:** 2026-07-28
**Status:** Approved

## Overview

Add a client-side search bar to the Menu section that filters menu items by name across all categories simultaneously.

## Design

### Search Input

- A search input placed between the section header and the category tabs
- Left-aligned search icon (magnifying glass SVG)
- Placeholder text: `"Cari menu..."`
- Clear button (X icon) appears when input has text, resets search and returns to active category tab
- Clean border style matching the existing aesthetic (`border border-stone-200/60`, `bg-white`, `rounded-xl`)
- Does NOT auto-focus on mount

### Behavior

| State | Behavior |
|---|---|
| `searchQuery === ""` | Normal category filtering — `activeCategory` tab determines what's shown |
| `searchQuery.length >= 1` | Filter `menuData` by `item.name` (case-insensitive includes). Ignore `activeCategory`. Results from ALL categories shown in grid |
| No results match | Show empty state: "Menu tidak ditemukan" with muted styling |
| User clears search or clicks clear button | `searchQuery = ""` → revert to active category |

Each card in search results displays a small category badge so users know which category the item belongs to (since items from multiple categories appear mixed).

### Components Touched

1. **`src/components/sections/Menu.tsx`**
   - Add `useState` for `searchQuery: string`
   - Add search input JSX between header and tabs
   - Change filter logic:
     - If `searchQuery` → filter by name across all items
     - Else → filter by `activeCategory` (existing behavior)
   - Pass `showCategory` to `MenuItemCard`

2. **`src/components/ui/MenuItemCard.tsx`**
   - Accept optional `showCategory?: boolean` prop
   - When true, render a small muted category label in the card

### Data Flow

```
searchQuery ──► Menu.tsx filter logic ──► menuData.filter(...) ──► filteredItems ──► grid
```

No new data structures needed. Search operates on existing `menuData` array.

### Edge Cases

- **Whitespace-only input**: Trim before filtering
- **Very long names**: Search still works, results truncated by existing card layout
- **Rapid typing**: No debounce — re-render is fast with <80 items. If perf ever becomes an issue, add `useMemo` + simple debounce
- **Category tabs during search**: Tabs remain visible but visually inactive (none highlighted). Clicking a tab clears search and switches to that category
- **Caps/insensitive**: Search is case-insensitive (`toLowerCase`)

### YAGNI (Explicitly Not Included)

- No debounce (small dataset)
- No text highlighting in results
- No sort/filter by price
- No search analytics
- No server-side search

## Implementation Plan

1. Add `searchQuery` state and search input to `Menu.tsx`
2. Update filter logic to check `searchQuery` first
3. Update `MenuItemCard` to accept and render `showCategory` prop
4. Verify build (`npm run build`)