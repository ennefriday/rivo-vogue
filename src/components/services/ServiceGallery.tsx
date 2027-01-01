'use client';

import { useState } from 'react';
import Photo from '@/components/ui/Photo';
import MediaLightbox from '@/components/home/MediaLightbox';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

// Repeating layout: wide and narrow frames set at different heights.
const LAYOUT = [
  'sm:col-span-7 aspect-[4/5]',
  'sm:col-span-5 aspect-[3/4] sm:mt-32',
  'sm:col-span-5 aspect-[3/4]',
  'sm:col-span-7 aspect-[4/5] sm:mt-24',
  'sm:col-span-6 aspect-[4/5]',
  'sm:col-span-6 aspect-[4/5] sm:mt-20',
];

export default function ServiceGallery({ images, layout = LAYOUT, showCaptions = false }: { images: GalleryImage[]; layout?: string[]; showCaptions?: boolean }) {
  const [openId, setOpenId] = useState<number | null>(null);
  const open = images.find((img) => img.id === openId);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-12 gap-3 sm:gap-6">
        {images.map((img, i) => (
          <button
            type="button"
            key={img.id}
            onClick={() => setOpenId(img.id)}
            aria-label={`Open photo: ${img.alt}`}
            className={`group block text-left cursor-zoom-in self-start ${i % 3 === 0 ? 'col-span-2' : ''} ${layout[i % layout.length].replace(/aspect-\S+/, '')}`}
          >
            <Photo src={img.src} alt={img.alt} sizes="(max-width: 640px) 100vw, 58vw" order={i % 2} className={layout[i % layout.length].match(/aspect-\S+/)?.[0]} />
            {showCaptions && <span className="block mt-3 text-ink/75">{img.alt}</span>}
          </button>
        ))}
      </div>
      <MediaLightbox
        item={open ? { id: String(open.id), title: open.alt, mediaType: 'image', mediaSrc: open.src } : null}
        onClose={() => setOpenId(null)}
      />
    </>
  );
}
