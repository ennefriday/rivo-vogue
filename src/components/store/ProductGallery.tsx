'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import MediaLightbox from '@/components/home/MediaLightbox';

/** Swipeable photos on phones, a stacked column on desktop. Tap any photo to zoom. */
export function ProductGallery({ images, productName }: { images: string[]; productName: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index !== active) setActive(index);
  };

  const showImage = (index: number) => {
    const el = trackRef.current;
    el?.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex lg:flex-col lg:gap-8 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 lg:mx-0"
      >
        {images.map((src, index) => (
          <button
            type="button"
            key={src}
            onClick={() => setOpenIndex(index)}
            aria-label={`Zoom ${productName}, photo ${index + 1} of ${images.length}`}
            className="relative shrink-0 w-full snap-center aspect-[4/5] overflow-hidden lg:rounded-xl bg-brand-ivory/5 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-gold"
          >
            <Image
              src={src}
              alt={`${productName}, photo ${index + 1}`}
              fill
              preload={index === 0}
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-brand-charcoal/70 text-brand-ivory flex items-center justify-center">
              <ZoomIn className="w-5 h-5" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {images.length > 1 && (
        <div className="lg:hidden flex justify-center mt-2">
          {images.map((src, index) => (
            <button
              type="button"
              key={src}
              onClick={() => showImage(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-current={index === active}
              className="p-3 focus-visible:outline-2 focus-visible:outline-brand-gold rounded-full"
            >
              <span className={`block h-2 rounded-full transition-all ${index === active ? 'w-6 bg-brand-gold' : 'w-2 bg-brand-ivory/40'}`} />
            </button>
          ))}
        </div>
      )}

      <MediaLightbox
        item={
          openIndex === null
            ? null
            : { id: images[openIndex], title: productName, mediaType: 'image', mediaSrc: images[openIndex] }
        }
        onClose={() => setOpenIndex(null)}
      />
    </div>
  );
}
