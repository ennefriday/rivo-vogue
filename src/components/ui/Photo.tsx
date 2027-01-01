import type { CSSProperties } from 'react';
import Image from 'next/image';

interface PhotoProps {
  src: string;
  alt: string;
  sizes: string;
  /** Sets the size or shape, e.g. "aspect-[4/5]". */
  className?: string;
  imgClassName?: string;
  parallax?: boolean;
  reveal?: boolean;
  preload?: boolean;
  /** Stagger position among siblings. */
  order?: number;
}

/** Image that unveils from the bottom edge, with optional drift while scrolling. */
export default function Photo({
  src, alt, sizes, className = '', imgClassName = '', parallax = false, reveal = true, preload = false, order = 0,
}: PhotoProps) {
  return (
    <span
      className={`photo ${className}`}
      data-reveal={reveal ? 'photo' : undefined}
      style={{ '--i': order } as CSSProperties}
    >
      <span className="photo-clip">
        <span className={`photo-in ${parallax ? 'parallax' : ''}`}>
          <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${imgClassName}`} />
        </span>
      </span>
    </span>
  );
}
