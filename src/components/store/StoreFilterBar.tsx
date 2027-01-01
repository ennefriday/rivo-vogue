import type { ProductCategory } from '@/lib/storeData';

interface StoreFilterBarProps {
  categories: ProductCategory[];
  activeCategory: ProductCategory;
  onSelect: (category: ProductCategory) => void;
  productCounts: Record<string, number>;
}

export function StoreFilterBar({ categories, activeCategory, onSelect, productCounts }: StoreFilterBarProps) {
  return (
    <div className="sticky top-0 z-30 bg-brand-charcoal/95 border-b border-brand-ivory/10 py-2.5">
      <div
        role="group"
        aria-label="Filter products by category"
        className="max-w-[1400px] mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar px-6 lg:px-12"
      >
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              type="button"
              key={category}
              onClick={() => onSelect(category)}
              aria-pressed={isActive}
              className={`flex items-center gap-2 min-h-11 px-4 text-sm font-medium whitespace-nowrap rounded-full border transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-gold ${
                isActive
                  ? 'bg-brand-gold text-brand-charcoal border-brand-gold'
                  : 'text-brand-ivory/80 border-brand-ivory/20 hover:text-brand-ivory hover:border-brand-ivory/40'
              }`}
            >
              {category}
              <span className="text-xs tabular-nums opacity-70">{productCounts[category] ?? 0}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
