# Task 2: Add search bar and logic to Menu.tsx

**Files:**
- Modify: `src/components/sections/Menu.tsx`

**Interfaces:**
- Consumes: `MenuItemCard` with new `showCategory` prop from Task 1
- Produces: working search UI integrated with existing category tabs

### Steps

1. **Add `searchQuery` state and filter logic**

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

2. **Add search input JSX between header and tabs**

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

3. **Pass `showCategory` to MenuItemCard when searching**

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

4. **Update empty state message**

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

5. **Handle tab click during search**

Update the tab `onClick` to also clear search:

```tsx
onClick={() => {
  setActiveCategory(cat);
  setSearchQuery('');
}}
```

6. **Verify build**

Run: `npm run build`

Expected: No errors