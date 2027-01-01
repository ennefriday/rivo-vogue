'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { Product, ProductCategory } from '@/lib/storeData';
import { ProductCard } from './ProductCard';

const CATEGORIES: ProductCategory[] = ['All', 'Dresses', 'Bags', 'Shoes', 'Perfumes'];
type Sort = 'featured' | 'low' | 'high';

/** Takes one product from each category in turn, so "All" opens with a mix. */
function mixCategories(products: Product[]) {
  const groups = CATEGORIES.slice(1).map((c) => products.filter((p) => p.category === c));
  const longest = Math.max(...groups.map((g) => g.length));
  return Array.from({ length: longest }, (_, i) => groups.flatMap((g) => g[i] ?? [])).flat();
}

const amount = (p: Product) => Number(p.price.replace(/\D/g, ''));

export function ProductGrid({ initialProducts }: { initialProducts: Product[] }) {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [sort, setSort] = useState<Sort>('featured');
  const topRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLSpanElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Slide the stitched underline to the chosen category.
  useLayoutEffect(() => {
    const move = () => {
      const tab = tabsRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!tab || !threadRef.current) return;
      threadRef.current.style.width = `${tab.offsetWidth}px`;
      threadRef.current.style.translate = `${tab.offsetLeft}px 0`;
    };
    move();
    document.fonts?.ready.then(move);
    window.addEventListener('resize', move);
    return () => window.removeEventListener('resize', move);
  }, [category]);

  const inCategory = category === 'All' ? mixCategories(initialProducts) : initialProducts.filter((p) => p.category === category);
  const products = sort === 'featured' ? inCategory : [...inCategory].sort((a, b) => (sort === 'low' ? amount(a) - amount(b) : amount(b) - amount(a)));

  const choose = (next: ProductCategory) => {
    setCategory(next);
    const top = topRef.current;
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' });
  };

  return (
    <section>
      <div ref={topRef} />
      <div className="sticky top-0 z-20 bg-ivory border-b border-ink/15">
        <div className="gutter flex items-center justify-between gap-6">
          <div ref={tabsRef} role="group" aria-label="Filter by category" className="relative flex gap-6 sm:gap-9 overflow-x-auto no-scrollbar -mx-[var(--gutter)] px-[var(--gutter)] sm:mx-0 sm:px-0">
            {CATEGORIES.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => choose(c)}
                aria-pressed={c === category}
                className={`min-h-14 whitespace-nowrap font-[550] transition-colors duration-500 focus-visible:-outline-offset-4 ${c === category ? 'text-ink' : 'text-ink/65 hover:text-ink'}`}
              >
                {c}
              </button>
            ))}
            <span ref={threadRef} className="stitch absolute left-0 bottom-0 transition-[width,translate] duration-700 ease-couture" aria-hidden="true" />
          </div>
          <label className="hidden sm:flex items-center gap-2 shrink-0">
            <span className="text-ink/70">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="min-h-11 bg-transparent font-[550]">
              <option value="featured">Featured</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="gutter pt-8 pb-[clamp(4.5rem,10vw,10rem)]">
        <p className="mb-7 text-ink/75" aria-live="polite">{products.length} pieces</p>
        <div key={`${category}-${sort}`} className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-16">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} order={i % 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
