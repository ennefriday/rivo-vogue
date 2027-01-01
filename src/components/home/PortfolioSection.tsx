'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { m as motion } from 'framer-motion';
import { GownBadgeIcon } from '@/components/icons/GownBadgeIcon';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO_IMAGES, PORTFOLIO_VIDEOS, PortfolioItem } from '@/lib/homeData';
import { coutureEase } from '@/lib/animations';
import BackgroundVideo from '@/components/ui/BackgroundVideo';
import MediaLightbox from './MediaLightbox';

const ARROW_CLASS =
  'w-12 h-12 rounded-full border border-brand-gold/40 flex items-center justify-center text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-charcoal disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold';

export default function PortfolioSection() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
    if (start !== edges.start || end !== edges.end) setEdges({ start, end });
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' });
  };

  return (
    <>
      <section className="relative bg-brand-charcoal text-brand-ivory overflow-hidden">
        <div className="px-6 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-8 sm:pb-10 relative z-10">
          <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: coutureEase }}
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <GownBadgeIcon className="w-3.5 h-3.5 text-brand-pink" />
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-brand-pink font-medium">
                  Our Masterpieces
                </span>
              </div>
              <h2 className="font-serif text-[clamp(2.25rem,5vw,4rem)] font-light leading-[1.05] tracking-tight">
                Stories of Elegance <br />
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-ivory via-brand-gold to-brand-ivory">
                  &amp; Joy
                </span>
              </h2>
            </motion.div>

            <div className="flex items-end justify-between gap-8">
              <p className="font-sans text-brand-ivory/80 max-w-md font-light leading-relaxed">
                Discover real stories of women who chose Rivo Vogue to make their special days unforgettable—from breathtaking white gowns to stunning asoebi.
              </p>
              <div className="hidden sm:flex gap-3 shrink-0">
                <button type="button" onClick={() => scrollByCard(-1)} disabled={edges.start} aria-label="Previous photos" className={ARROW_CLASS}>
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button type="button" onClick={() => scrollByCard(1)} disabled={edges.end} aria-label="More photos" className={ARROW_CLASS}>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="relative z-10 flex gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 sm:px-8 lg:px-12 scroll-px-6 sm:scroll-px-8 lg:scroll-px-12 pb-4"
        >
          {PORTFOLIO_IMAGES.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setSelectedItem(item)}
              aria-label={`Open photo: ${item.title}`}
              className="group relative shrink-0 snap-start w-[78vw] sm:w-[340px] lg:w-[400px] xl:w-[440px] aspect-[3/4] overflow-hidden rounded-lg bg-brand-ivory/5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-gold"
            >
              <Image
                src={item.mediaSrc}
                alt={`${item.title}, ${item.category.toLowerCase()} by Rivo Vogue`}
                fill
                sizes="(max-width: 640px) 78vw, 440px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 p-5 pt-16 bg-gradient-to-t from-brand-charcoal/85 to-transparent">
                <span className="block font-serif text-xl text-brand-ivory capitalize">{item.title.toLowerCase()}</span>
                <span className="block mt-1 font-sans text-sm text-brand-gold">{item.category}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="relative bg-brand-charcoal text-brand-ivory px-6 sm:px-8 lg:px-12 pt-8 pb-16 sm:pb-24 overflow-hidden">
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 gap-3 md:gap-8">
          {PORTFOLIO_VIDEOS.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setSelectedItem(item)}
              aria-label={`Play video: ${item.title}`}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-brand-ivory/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              {item.posterSrc && (
                <Image src={item.posterSrc} alt="" fill sizes="(max-width: 1100px) 50vw, 540px" className="object-cover" />
              )}
              <BackgroundVideo src={item.mediaSrc} />
              <span className="absolute bottom-3 left-3 md:bottom-5 md:left-5 w-11 h-11 md:w-14 md:h-14 rounded-full bg-brand-charcoal/70 border border-brand-ivory/30 flex items-center justify-center text-brand-ivory transition-colors group-hover:bg-brand-gold group-hover:text-brand-charcoal">
                <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        <MediaLightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
      </section>
    </>
  );
}
