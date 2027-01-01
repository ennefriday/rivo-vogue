'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { PORTFOLIO_IMAGES, PORTFOLIO_VIDEOS, type PortfolioItem } from '@/lib/homeData';
import BackgroundVideo from '@/components/ui/BackgroundVideo';
import Carousel from '@/components/ui/Carousel';
import Lines from '@/components/ui/Lines';
import MediaLightbox from './MediaLightbox';

// Two films sit among the photographs.
const ITEMS = [...PORTFOLIO_IMAGES.slice(0, 3), PORTFOLIO_VIDEOS[0], ...PORTFOLIO_IMAGES.slice(3, 6), PORTFOLIO_VIDEOS[1], ...PORTFOLIO_IMAGES.slice(6)];

const titleCase = (text: string) => text.toLowerCase().replace(/(^|\s)(?!de\b)\S/g, (c) => c.toUpperCase());

export default function PortfolioSection() {
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  return (
    <section className="bg-ink text-ivory section">
      <Carousel
        label="Our work"
        heading={
          <>
            <Lines lines={['Stories of elegance', <em key="j">&amp; joy</em>]} />
            <p className="lead mt-5 max-w-[46ch] text-ivory/80" data-reveal="up">
              Real women who chose Rivo Vogue for their special days, from breathtaking white gowns to stunning asoebi.
            </p>
          </>
        }
      >
        {ITEMS.map((item) => {
          const isVideo = item.mediaType === 'video';
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => setSelected(item)}
              aria-label={`${isVideo ? 'Play film' : 'Open photo'}: ${titleCase(item.title)}`}
              className="group shrink-0 snap-start text-left w-[78vw] sm:w-auto"
            >
              <span
                className="relative block overflow-hidden bg-ivory/5 w-full sm:w-auto aspect-[3/4] sm:aspect-(--ratio) sm:h-[min(68svh,44rem)]"
                style={{ '--ratio': item.ratio } as React.CSSProperties}
              >
                <Image
                  src={isVideo ? item.posterSrc! : item.mediaSrc}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 78vw, 56vh"
                  className="object-cover transition-[scale] duration-[1.4s] ease-couture group-hover:scale-[1.04]"
                />
                {isVideo && (
                  <>
                    <BackgroundVideo src={item.mediaSrc} />
                    <span className="absolute left-5 bottom-5 w-14 h-14 rounded-full bg-ivory text-ink flex items-center justify-center transition-transform duration-500 ease-couture group-hover:scale-110">
                      <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                    </span>
                  </>
                )}
              </span>
              <span className="mt-4 flex items-baseline justify-between gap-6">
                <span className="title">{titleCase(item.title)}</span>
                <span className="text-[0.9375rem] text-ivory/70">{item.category}</span>
              </span>
            </button>
          );
        })}
      </Carousel>
      <MediaLightbox item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
