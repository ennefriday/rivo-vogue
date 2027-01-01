"use client";

import { useState, useRef } from 'react';
import type { Product, ProductCategory } from '@/lib/storeData';
import { ProductRevealCard } from './ProductRevealCard';
import { StoreFilterBar } from './StoreFilterBar';
import { Truck, ShieldCheck, MessageCircle } from 'lucide-react';

const CATEGORIES: ProductCategory[] = ['All', 'Dresses', 'Bags', 'Shoes', 'Perfumes'];

/** Takes one product from each category in turn, so "All" opens with a mix. */
function mixCategories(products: Product[]) {
  const groups = CATEGORIES.slice(1).map((c) => products.filter((p) => p.category === c));
  const longest = Math.max(...groups.map((g) => g.length));
  return Array.from({ length: longest }, (_, i) => groups.flatMap((g) => g[i] ?? [])).flat();
}

export function ProductGrid({ initialProducts }: { initialProducts: Product[] }) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const gridRef = useRef<HTMLDivElement>(null);

  const productCounts = Object.fromEntries(
    CATEGORIES.map((c) => [c, c === 'All' ? initialProducts.length : initialProducts.filter((p) => p.category === c).length]),
  );

  const filteredProducts =
    activeCategory === 'All'
      ? mixCategories(initialProducts)
      : initialProducts.filter((p) => p.category === activeCategory);

  const handleSelect = (category: ProductCategory) => {
    setActiveCategory(category);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="bg-brand-charcoal min-h-screen">
      <StoreFilterBar
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelect={handleSelect}
        productCounts={productCounts}
      />

      <div ref={gridRef} className="scroll-mt-16 py-8 md:py-16 px-6 lg:px-12 max-w-[1400px] mx-auto">

        {/* Results summary */}
        <div className="flex items-center justify-between mb-8">
          <p className="!text-sm text-brand-ivory/70" aria-live="polite">
            Showing <span className="text-brand-ivory font-medium">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' && <> in <span className="text-brand-gold/80">{activeCategory}</span></>}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {filteredProducts.map((product) => (
            <ProductRevealCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Trust / Delivery info strip */}
      <div className="border-t border-brand-ivory/[0.06] bg-[#0a0807]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10 md:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-brand-gold/15 flex items-center justify-center shrink-0 bg-brand-gold/[0.04]">
                <Truck className="w-4 h-4 text-brand-gold" />
              </div>
              <div>
                <p className="font-serif text-sm text-brand-ivory mb-1">State Wide Delivery</p>
                <p className="text-xs text-brand-ivory/65 font-light leading-relaxed">Secure tracked delivery anywhere in Delta State.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-brand-gold/15 flex items-center justify-center shrink-0 bg-brand-gold/[0.04]">
                <ShieldCheck className="w-4 h-4 text-brand-gold" />
              </div>
              <div>
                <p className="font-serif text-sm text-brand-ivory mb-1">Authentic Luxury</p>
                <p className="text-xs text-brand-ivory/65 font-light leading-relaxed">Premium materials and expert craftsmanship on every piece.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-brand-gold/15 flex items-center justify-center shrink-0 bg-brand-gold/[0.04]">
                <MessageCircle className="w-4 h-4 text-brand-gold" />
              </div>
              <div>
                <p className="font-serif text-sm text-brand-ivory mb-1">Easy Ordering</p>
                <p className="text-xs text-brand-ivory/65 font-light leading-relaxed">Message us on WhatsApp to place orders and get updates.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
