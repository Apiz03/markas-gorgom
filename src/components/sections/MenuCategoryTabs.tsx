'use client';

import { TabButton } from '@/components/ui/TabButton';
import { categoryOrder, categoryLabels, type Category } from '@/data/menu';

interface MenuCategoryTabsProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export const MenuCategoryTabs = ({ activeCategory, onCategoryChange }: MenuCategoryTabsProps) => (
  <div
    role="tablist"
    aria-label="Kategori menu"
    className="flex gap-2 overflow-x-auto pb-4 px-2 -mx-2 scrollbar-hide"
  >
    {categoryOrder.map((category) => (
      <TabButton
        key={category}
        role="tab"
        aria-selected={activeCategory === category}
        aria-controls={`panel-${category}`}
        id={`tab-${category}`}
        active={activeCategory === category}
        variant="pill"
        onClick={() => onCategoryChange(category)}
        className="whitespace-nowrap"
      >
        {categoryLabels[category]}
      </TabButton>
    ))}
  </div>
);
