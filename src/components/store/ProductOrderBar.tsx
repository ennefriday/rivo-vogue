'use client';

import { useEffect, useState } from 'react';
import type { Product } from '@/lib/storeData';
import { whatsappUrl } from '@/lib/site';

/** Keeps the price and order button in reach on phones while the main button is off screen. */
export function ProductOrderBar({ product }: { product: Product }) {
  const [isMainVisible, setIsMainVisible] = useState(false);

  useEffect(() => {
    const main = document.getElementById('order-button');
    if (!main) return;
    const io = new IntersectionObserver(([entry]) => setIsMainVisible(entry.isIntersecting));
    io.observe(main);
    return () => io.disconnect();
  }, []);

  return (
    <div className="action-bar" data-hidden={isMainVisible} role="region" aria-label="Order this product">
      <div className="flex-1 min-w-0">
        <p className="text-[0.9375rem] leading-snug truncate">{product.name}</p>
        <p className="font-[600] leading-snug">{product.price}</p>
      </div>
      <a
        href={whatsappUrl(`Hello Rivo Vogue, I am interested in ordering the ${product.name} (${product.price}). Can we discuss the details?`)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ink !min-h-12"
      >
        Order
      </a>
    </div>
  );
}
