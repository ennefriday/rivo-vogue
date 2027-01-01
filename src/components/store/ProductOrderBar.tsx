import { MessageCircle } from 'lucide-react';
import type { Product } from '@/lib/storeData';
import { whatsappUrl } from '@/lib/site';

/** Keeps the price and order button in reach on phones. */
export function ProductOrderBar({ product }: { product: Product }) {
  return (
    <div className="mobile-action-bar" role="region" aria-label="Order this product">
      <div className="flex-1 min-w-0">
        <p className="!text-sm text-brand-ivory/75 truncate">{product.name}</p>
        <p className="!text-base !font-semibold text-brand-gold">{product.price}</p>
      </div>
      <a
        href={whatsappUrl(`Hello Rivo Vogue, I am interested in ordering the ${product.name} (${product.price}). Can we discuss the details?`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-brand-gold text-brand-charcoal font-sans text-sm font-semibold active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        Order
      </a>
    </div>
  );
}
