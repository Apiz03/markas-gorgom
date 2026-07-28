# Task 1: Update MenuItemCard with category badge

**Files:**
- Modify: `src/components/ui/MenuItemCard.tsx`

**Interfaces:**
- Consumes: existing `MenuItemCardProps` interface
- Produces: updated component that accepts optional `showCategory: boolean` + `category: string` props

### Steps

1. **Add `showCategory` and `category` to props**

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

2. **Render category badge when `showCategory` is true**

After the price span and before `</div>` (closing the flex row), add:

```tsx
{showCategory && (
  <span className="text-xs text-text-muted bg-stone-100 px-2 py-0.5 rounded-full">
    {category}
  </span>
)}
```

3. **Verify build**

Run: `npm run build`

Expected: No errors