# Menu Search Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a client-side search bar to the Menu section that filters items by name across all categories.

**Architecture:** Client-side React state + filter. Search input in `Menu.tsx` controls `searchQuery` state. When non-empty, filter `menuData` by name (case-insensitive) ignoring `activeCategory`. Results show a category badge on each card.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion

## Global Constraints

- Use existing patterns (`'use client'`, Tailwind utility classes, Framer Motion `AnimatePresence`)
- Match existing color tokens (`text-text-muted`, `bg-white`, `border-stone-200/60`, `rounded-xl`, etc.)
- No new dependencies
- Keep search immediate (no debounce) — dataset is <80 items

---

### Task 1: Update MenuItemCard with category badge

**Files:**
- Modify: `src/components/ui/MenuItemCard.tsx`
- No test file (this project has no test suite)

**Interfaces:**
- Consumes: existing `MenuItemCardProps` interface
- Produces: updated component that accepts optional `showCategory: boolean` + `category: string` props

- [ ] **Step 1: Add `showCategory` and `category` to props**

```tsx
interface MenuItemCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  popular?: boolean;
  showCategory?: boolean;
  onOrder?: () => void;
}
```

Update destructuring:

```tsx
export const MenuItemCard = ({ id, name, price, category, popular, showCategory, onOrder }: MenuItemCardProps) => {
```

- [ ] **Step 2: Render category badge when `showCategory` is true**

After the price span and before `</div>` (closing the flex row), add:

```tsx
{showCategory && (
  <span className="text-xs text-text-muted bg-stone-100 px-2 py-0.5 rounded-full">
    {category}
  </span>
)}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: No errors

---

### Task 2: Add search bar and logic to Menu.tsx

**Files:**
- Modify: `src/components/sections/Menu.tsx`

**Interfaces:**
- Consumes: `MenuItemCard` with new `showCategory` prop
- Produces: working search UI integrated with existing category tabs

- [ ] **Step 1: Add `searchQuery` state and filter logic**

Add new state after `activeCategory`:

```tsx
const [searchQuery, setSearchQuery] = useState('');
```

Replace the existing filter:

```tsx
const filteredItems = menuData.filter((item) => {
  if (searchQuery.trim()) {
    return item.name.toLowerCase().includes(searchQuery.toLowerCase());
  }
  return item.category === activeCategory;
});
```

- [ ] **Step 2: Add search input JSX between header and tabs**

After the closing `</div>` of the header section and before the `<div className="overflow-x-auto...">` (tabs), add:

```tsx
<div className="relative max-w-md mx-auto w-full">
  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
  </svg>
  <input
    type="text"
    placeholder="Cari menu..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="w-full pl-10 pr-10 py-2.5 rounded-xl text-sm bg-white border border-stone-200/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-brown-300 focus:border-brand-brown-300 transition-all text-text-dark placeholder:text-text-muted"
  />
  {searchQuery && (
    <button
      onClick={() => setSearchQuery('')}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-dark transition-colors"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  )}
</div>
```

- [ ] **Step 3: Pass `showCategory` to MenuItemCard when searching**

In the grid, add the prop:

```tsx
<MenuItemCard
  id={item.id}
  name={item.name}
  price={item.price}
  category={item.category}
  popular={item.popular}
  showCategory={searchQuery.trim().length > 0}
  onOrder={...}
/>
```

- [ ] **Step 4: Update empty state message**

Replace the empty state to handle both cases:

```tsx
{filteredItems.length === 0 && (
  <div className="text-center py-16 text-text-muted">
    <p className="text-lg">
      {searchQuery.trim() ? 'Menu tidak ditemukan' : 'Belum ada menu di kategori ini.'}
    </p>
  </div>
)}
```

- [ ] **Step 5: Handle tab click during search**

Update the tab `onClick` to also clear search:

```tsx
onClick={() => {
  setActiveCategory(cat);
  setSearchQuery('');
}}
```

- [ ] **Step 6: Verify build**

Run: `npm run build`
Expected: No errors

---

### Self-Review Checklist

- [x] **Spec coverage**: Search input ✓, all-category filtering ✓, category badge ✓, empty state ✓, clear button ✓, tab click clears search ✓
- [x] **Placeholder scan**: No TBD, TODOs, or "implement later"
- [x] **Type consistency**: `showCategory?: boolean` used consistently in props and usage