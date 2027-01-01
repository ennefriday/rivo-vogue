'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxMedia {
  id: string;
  title: string;
  mediaType: 'image' | 'video';
  mediaSrc: string;
  category?: string;
  caption?: string;
}

interface MediaLightboxProps {
  item: LightboxMedia | null;
  onClose: () => void;
}

export default function MediaLightbox({ item, onClose }: MediaLightboxProps) {
  if (!item) return null;
  return <LightboxDialog key={item.id} item={item} onClose={onClose} />;
}

/** Uses a native modal <dialog>, which handles focus trapping, Escape and returning focus. */
function LightboxDialog({ item, onClose }: { item: LightboxMedia; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const isImage = item.mediaType === 'image';
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Start zoomed photos at the centre rather than the top-left corner.
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el || !isZoomed) return;
    el.scrollTo((el.scrollWidth - el.clientWidth) / 2, (el.scrollHeight - el.clientHeight) / 2);
  }, [isZoomed]);

  // Layout effect, so cleanup closes the dialog (and restores focus) before it leaves the page.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new Event('pause-background-videos'));
    return () => {
      dialog?.close();
      document.body.style.overflow = '';
      window.dispatchEvent(new Event('play-background-videos'));
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={item.title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="lightbox fixed inset-0 m-0 w-screen h-dvh max-w-none max-h-none bg-brand-charcoal text-brand-ivory"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
          <div className="min-w-0">
            <p className="font-serif !text-lg truncate">{item.title}</p>
            {item.category && <p className="!text-sm text-brand-gold">{item.category}</p>}
          </div>
          <div className="flex gap-2 shrink-0">
            {isImage && (
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/15 focus-visible:outline-2 focus-visible:outline-brand-gold"
              >
                {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-12 h-12 flex items-center justify-center rounded-full border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/15 focus-visible:outline-2 focus-visible:outline-brand-gold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex-1 min-h-0 overflow-auto overscroll-contain"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {isImage ? (
            <div
              onClick={() => setIsZoomed((z) => !z)}
              className={`relative mx-auto ${isZoomed ? 'w-[200%] h-[200%] cursor-zoom-out' : 'w-full h-full cursor-zoom-in'}`}
            >
              <Image
                src={item.mediaSrc}
                alt={item.title}
                fill
                sizes={isZoomed ? '200vw' : '100vw'}
                loading="eager"
                className="object-contain"
              />
            </div>
          ) : (
            <video src={item.mediaSrc} autoPlay controls playsInline className="w-full h-full object-contain" />
          )}
        </div>

        {item.caption && (
          <p className="px-4 sm:px-6 py-4 !text-sm text-brand-ivory/75 text-center">{item.caption}</p>
        )}
      </div>
    </dialog>
  );
}
