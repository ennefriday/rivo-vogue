'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { m as motion } from 'framer-motion';
import { GownBadgeIcon } from '@/components/icons/GownBadgeIcon';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/lib/storeData';
import { coutureEase } from '@/lib/animations';
import { whatsappUrl } from '@/lib/site';

const ARROW_CLASS =
  'w-12 h-12 rounded-full border border-brand-gold/40 flex items-center justify-center text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold';

export default function StoreTeaserSection({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: 'smooth' });
  };

  return (
    <section id="store-teaser" className="relative py-16 sm:py-28 bg-brand-charcoal text-brand-ivory border-t border-brand-gold/10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex items-end justify-between gap-8 px-6 sm:px-8 lg:px-12 pb-8 sm:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: coutureEase }}
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <GownBadgeIcon className="w-3.5 h-3.5 text-brand-pink" />
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-brand-pink font-medium">
                Shop the Collection
              </span>
            </div>
            <h2 className="font-serif text-[clamp(2.25rem,5vw,4rem)] font-light leading-[1.05] tracking-tight">
              Perfect Accessories <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-ivory via-brand-gold to-brand-ivory">
                for Every Occasion
              </span>
            </h2>
          </motion.div>
          <div className="hidden sm:flex gap-3 shrink-0">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous products" className={ARROW_CLASS}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="More products" className={ARROW_CLASS}>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 sm:px-8 lg:px-12 scroll-px-6 sm:scroll-px-8 lg:scroll-px-12 pb-4"
        >
          {products.map((item) => (
            <article
              key={item.id}
              className="group relative shrink-0 snap-start w-[72vw] max-w-[300px] sm:w-[320px] sm:max-w-none rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col overflow-hidden transition-colors duration-500 hover:border-brand-gold/40"
            >
              <Link
                href={`/store/${item.slug}`}
                aria-label={`View ${item.name}`}
                className="relative block aspect-[4/5] overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-gold"
              >
                <Image
                  src={item.coverImage}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 72vw, 320px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-brand-charcoal/80 text-xs text-brand-gold font-medium">
                    {item.category}
                  </span>
                  {item.originalPrice ? (
                    <span className="px-3 py-1 rounded-full bg-red-700 text-white text-xs font-semibold">Sale</span>
                  ) : (
                    item.isNewArrival && (
                      <span className="px-3 py-1 rounded-full bg-brand-pink text-brand-charcoal text-xs font-semibold">New</span>
                    )
                  )}
                </span>
              </Link>

              <div className="flex-1 flex flex-col p-5">
                <h3 className="font-serif !text-lg font-light leading-snug line-clamp-2">{item.name}</h3>
                <div className="flex items-baseline gap-3 mt-2 mb-5">
                  <span className="font-sans text-lg font-semibold text-brand-gold">{item.price}</span>
                  {item.originalPrice && (
                    <s className="font-sans text-sm text-brand-ivory/70">{item.originalPrice}</s>
                  )}
                </div>
                <div className="mt-auto flex gap-2.5">
                  <Link
                    href={`/store/${item.slug}`}
                    className="flex-1 inline-flex items-center justify-center min-h-11 rounded-full border border-white/20 text-sm font-medium transition-colors hover:border-brand-gold hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                  >
                    Details
                  </Link>
                  <a
                    href={whatsappUrl(`Hello Rivo Vogue, I'd like to order the ${item.name} (${item.price}). Please share the details.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${item.name} on WhatsApp`}
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 rounded-full bg-brand-gold text-brand-charcoal text-sm font-semibold transition-colors hover:bg-brand-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    Order
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 px-6 flex justify-center">
          <Link
            href="/store"
            className="inline-flex items-center justify-center gap-3 min-h-12 w-full sm:w-auto px-8 rounded-full border border-brand-gold/50 text-brand-gold text-sm font-semibold transition-colors hover:bg-brand-gold hover:text-brand-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            See the full store
          </Link>
        </div>
      </div>
    </section>
  );
}
