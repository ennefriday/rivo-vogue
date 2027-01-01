import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Morph from '@/components/ui/Morph';
import type { Product } from '@/lib/storeData';
import { whatsappUrl } from '@/lib/site';

interface ProductCardProps {
  product: Product;
  className?: string;
  sizes?: string;
  order?: number;
}

export function ProductCard({ product, className = '', sizes = '(max-width: 640px) 35vw, (max-width: 1024px) 33vw, 25vw', order }: ProductCardProps) {
  const hasHoverImage = Boolean(product.hoverImage) && product.hoverImage !== product.coverImage;

  return (
    <article
      className={`group relative flex flex-col ${className}`}
      data-reveal={order === undefined ? undefined : 'up'}
      style={{ '--i': order ?? 0 } as CSSProperties}
    >
      <Morph name={`product-${product.slug}`}>
        <span className="relative block aspect-[3/4] overflow-hidden bg-shell">
          <Image src={product.coverImage} alt={product.name} fill sizes={sizes} className="object-cover transition-[scale] duration-[1.4s] ease-couture group-hover:scale-[1.045]" />
          {hasHoverImage && (
            <Image
              src={product.hoverImage}
              alt=""
              fill
              sizes={sizes}
              className="hidden lg:block object-cover [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0)] transition-[clip-path] duration-[0.9s] ease-drape"
            />
          )}
          {(product.originalPrice || product.isNewArrival) && (
            <span className={`absolute top-3 left-3 px-3 py-1 text-[0.8125rem] font-[550] ${product.originalPrice ? 'bg-rose-deep text-ivory' : 'bg-ivory text-ink'}`}>
              {product.originalPrice ? 'Sale' : 'New'}
            </span>
          )}
        </span>
      </Morph>
      <h3 className="mt-4 font-serif font-[400] text-[1.0625rem] sm:text-[1.2rem] leading-snug tracking-[-0.01em]">
        <Link href={`/store/${product.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-gold focus-visible:after:outline-offset-4">
          {product.name}
        </Link>
      </h3>
      <div className="mt-1 flex items-start justify-between gap-3">
        <p className="tabular-nums leading-snug py-2">
          {product.price}
          {product.originalPrice && <s className="block sm:inline sm:ml-2 text-[0.9375rem] text-ink/65">{product.originalPrice}</s>}
        </p>
        <a
          href={whatsappUrl(`Hello Rivo Vogue, I'd like to order the ${product.name} (${product.price}). Please share the details.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${product.name} on WhatsApp`}
          className="link relative z-10 text-[0.9375rem] !py-2"
        >
          Order <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
