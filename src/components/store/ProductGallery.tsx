'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import MediaLightbox from '@/components/home/MediaLightbox';
import Morph from '@/components/ui/Morph';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  slug: string;
}

/** Swipeable photos on phones, a stacked column on desktop. Tap any photo to zoom. */
export function ProductGallery({ images, productName, slug }: ProductGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index !== active) setActive(index);
  };

  return (
    <div className="-mx-[var(--gutter)] lg:mx-0">
      <div ref={trackRef} onScroll={handleScroll} className="flex lg:flex-col lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar">
        {images.map((src, index) => {
          const photo = (
            <span className="relative block aspect-[4/5] overflow-hidden bg-shell">
              <Image src={src} alt={`${productName}, photo ${index + 1}`} fill preload={index === 0} sizes="(max-width: 1023px) 70vw, 58vw" className="object-cover transition-[scale] duration-[1.4s] ease-couture group-hover:scale-[1.03]" />
            </span>
          );
          return (
            <button
              type="button"
              key={src}
              onClick={() => setOpenIndex(index)}
              aria-label={`Zoom ${productName}, photo ${index + 1} of ${images.length}`}
              className="group relative shrink-0 w-full snap-center cursor-zoom-in focus-visible:-outline-offset-4"
            >
              {index === 0 ? <Morph name={`product-${slug}`}>{photo}</Morph> : photo}
              <span className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-ivory text-ink flex items-center justify-center transition-transform duration-700 ease-couture group-hover:rotate-90">
                <Plus className="w-5 h-5" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {images.length > 1 && (
        <div className="lg:hidden flex gutter mt-3">
          {images.map((src, index) => (
            <button
              type="button"
              key={src}
              onClick={() => trackRef.current?.scrollTo({ left: index * trackRef.current.clientWidth, behavior: 'smooth' })}
              aria-label={`Show photo ${index + 1}`}
              aria-current={index === active}
              className="relative flex-1 h-8 flex items-center"
            >
              <span className="w-full h-px bg-ink/20" />
              <span className={`stitch absolute inset-x-0 transition-[clip-path] duration-700 ease-couture ${index === active ? '[clip-path:inset(0)]' : '[clip-path:inset(0_100%_0_0)]'}`} />
            </button>
          ))}
        </div>
      )}

      <MediaLightbox
        item={openIndex === null ? null : { id: images[openIndex], title: productName, mediaType: 'image', mediaSrc: images[openIndex] }}
        onClose={() => setOpenIndex(null)}
      />
    </div>
  );
}
