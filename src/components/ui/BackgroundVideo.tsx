'use client';

import { useEffect, useRef, useState } from 'react';

interface BackgroundVideoProps {
  src: string;
  /** Used instead of `src` on phones. */
  mobileSrc?: string;
  poster?: string;
  className?: string;
}

/**
 * Muted looping video that downloads only once it is on screen and the page has
 * finished loading. It fades in over whatever still image sits behind it, and is
 * skipped for visitors who prefer reduced motion or have data saver switched on.
 */
export default function BackgroundVideo({ src, mobileSrc, poster, className = '' }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let isVisible = false;
    let isPaused = false;

    const sync = () => {
      if (!isVisible || isPaused) {
        video.pause();
        return;
      }
      if (!video.src) {
        video.src = mobileSrc && window.matchMedia('(max-width: 767px)').matches ? mobileSrc : src;
      }
      video.play().catch(() => {});
    };
    const pause = () => { isPaused = true; sync(); };
    const resume = () => { isPaused = false; sync(); };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      sync();
    });
    const start = () => observer.observe(video);

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    // Sent by the lightbox while it is open.
    window.addEventListener('pause-background-videos', pause);
    window.addEventListener('play-background-videos', resume);

    return () => {
      observer.disconnect();
      window.removeEventListener('load', start);
      window.removeEventListener('pause-background-videos', pause);
      window.removeEventListener('play-background-videos', resume);
    };
  }, [src, mobileSrc]);

  return (
    <video
      ref={ref}
      loop
      muted
      playsInline
      preload="none"
      poster={poster}
      onPlaying={() => setIsPlaying(true)}
      aria-hidden="true"
      tabIndex={-1}
      className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-700 ${
        poster || isPlaying ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
