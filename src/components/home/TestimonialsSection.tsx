'use client';

import { useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS_LIST } from '@/lib/homeData';

/** Splits a quote after each punctuation mark. Avoids regex lookbehind, which breaks the script on iOS below 16.4. */
const phrases = (quote: string) => (quote.match(/[^.!?,]+[.!?,]*/g) ?? [quote]).map((part) => part.trim());

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const count = TESTIMONIALS_LIST.length;
  const go = (step: number) => setActive((i) => (i + step + count) % count);

  return (
    <section className="bg-blush" aria-label="What our clients say">
      <div className="gutter section">
        <div className="grid" aria-live="polite">
          {TESTIMONIALS_LIST.map((item, i) => {
            const isActive = i === active;
            return (
              <figure key={item.id} inert={!isActive} className="[grid-area:1/1] flex flex-col justify-between gap-10" style={{ zIndex: isActive ? 1 : 0 }}>
                <blockquote className="font-serif font-[320] text-[clamp(1.5rem,3.5vw,3.4rem)] leading-[1.2] tracking-[-0.02em] max-w-[30em]">
                  {phrases(item.quote).map((part, k) => (
                    <span
                      key={k}
                      style={{ '--i': k, transitionDelay: isActive ? `${0.25 + k * 0.07}s` : '0s' } as CSSProperties}
                      className={`transition-[opacity,filter] ease-couture ${isActive ? 'duration-1000' : 'opacity-0 blur-[6px] duration-300'}`}
                    >
                      {k === 0 && '“'}{part}{k === phrases(item.quote).length - 1 ? '”' : ' '}
                    </span>
                  ))}
                </blockquote>
                <figcaption className={`transition-opacity duration-700 ${isActive ? 'delay-500' : 'opacity-0'}`}>
                  <span className="block title">{item.clientName}</span>
                  <span className="block mt-1 text-ink/75">{item.role}, {item.location}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="mt-10 flex items-center gap-5">
          <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous review"><ArrowLeft className="w-5 h-5" /></button>
          <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next review"><ArrowRight className="w-5 h-5" /></button>
          <span className="relative flex-1 max-w-64 h-px bg-ink/20" aria-hidden="true">
            <span className="stitch absolute inset-x-0 -top-px transition-[clip-path] duration-1000 ease-couture" style={{ clipPath: `inset(0 ${100 - ((active + 1) / count) * 100}% 0 0)` }} />
          </span>
        </div>
      </div>
    </section>
  );
}
