import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/storeData';
import { whatsappUrl } from '@/lib/site';

export function ProductRevealCard({ product }: { product: Product }) {
  const hasHoverImage = Boolean(product.hoverImage) && product.hoverImage !== product.coverImage;

  return (
    <article className="group flex flex-col">
      <Link
        href={`/store/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="relative block aspect-[3/4] overflow-hidden rounded-lg bg-brand-ivory/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
      >
        <Image
          src={product.coverImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {hasHoverImage && (
          <Image
            src={product.hoverImage}
            alt=""
            fill
            sizes="320px"
            className="hidden lg:block object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}
        {(product.originalPrice || product.isNewArrival) && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
              product.originalPrice ? 'bg-red-700 text-white' : 'bg-brand-gold text-brand-charcoal'
            }`}
          >
            {product.originalPrice ? 'Sale' : 'New'}
          </span>
        )}
      </Link>

      <div className="mt-3 flex-1 flex flex-col">
        <Link href={`/store/${product.slug}`} tabIndex={-1}>
          <h3 className="font-serif !text-base font-light text-brand-ivory leading-snug line-clamp-2 group-hover:text-brand-gold transition-colors duration-200">
            {product.name}
          </h3>
        </Link>
        <p className="font-sans !text-base font-medium text-brand-ivory mt-1 mb-3">
          {product.price}
          {product.originalPrice && (
            <s className="ml-2 text-sm font-light text-brand-ivory/70">{product.originalPrice}</s>
          )}
        </p>
        <a
          href={whatsappUrl(`Hello Rivo Vogue, I'd like to order the ${product.name} (${product.price}). Please share the details.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${product.name} on WhatsApp`}
          className="mt-auto inline-flex items-center justify-center gap-2 min-h-11 rounded-full border border-brand-gold/40 text-sm font-semibold text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          Order
        </a>
      </div>
    </article>
  );
}
