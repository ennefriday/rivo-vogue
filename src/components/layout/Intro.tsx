import type { CSSProperties } from 'react';
import Image from 'next/image';

function Word({ text, offset, className }: { text: string; offset: number; className: string }) {
  return (
    <span className={className}>
      {text.split('').map((letter, i) => (
        <span key={i} className="intro-letter" style={{ '--i': offset + i } as CSSProperties}>
          {letter}
        </span>
      ))}
    </span>
  );
}

/** Logo opening: the name rises above a gold seam, which is sewn and then parts. Styled in globals.css. */
export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-half intro-top">
        <div className="flex flex-col items-center pb-5 sm:pb-7">
          <Image src="/media/crest.webp" alt="" width={360} height={432} sizes="(max-width: 639px) 80px, 112px" preload className="intro-crest w-20 sm:w-28 h-auto mb-5 sm:mb-8" />
          <span className="block overflow-hidden font-serif font-[480] uppercase tracking-[0.06em] leading-[1.02] text-[clamp(2.6rem,9vw,7.5rem)] whitespace-nowrap">
            <Word text="Rivo" offset={0} className="text-gold" />
            <span className="inline-block w-[0.28em]" />
            <Word text="Vogue" offset={4} className="text-rose" />
          </span>
        </div>
      </div>
      <div className="intro-half intro-bottom">
        <p className="intro-tag pt-5 sm:pt-7 font-serif italic text-[clamp(1.15rem,2.2vw,1.9rem)] text-ivory/85">
          Bridals and Stitches
        </p>
      </div>
      <span className="intro-seam stitch" />
    </div>
  );
}
