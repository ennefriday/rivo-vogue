'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface CarouselProps {
  label: string;
  heading?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Side-scrolling row: swipe, drag with a mouse, or use the arrows. Progress is sewn along the bottom. */
export default function Carousel({ label, heading, children, className = '' }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLSpanElement>(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const shown = max > 0 ? (el.scrollLeft + el.clientWidth) / el.scrollWidth : 1;
    if (threadRef.current) threadRef.current.style.clipPath = `inset(0 ${100 - shown * 100}% 0 0)`;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft > max - 8;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [children]);

  const step = (direction: -1 | 1) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const perView = Math.max(1, Math.floor(el.clientWidth / (first.offsetWidth + gap)) - 1);
    el.scrollBy({ left: direction * perView * (first.offsetWidth + gap), behavior: 'smooth' });
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
    drag.current = { active: true, moved: false, x: e.clientX, left: trackRef.current.scrollLeft };
  };
  const onPointerMove = (e: PointerEvent) => {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    const dx = e.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(dx) < 6) return;
    if (!drag.current.moved) {
      drag.current.moved = true;
      el.setPointerCapture(e.pointerId);
      el.style.scrollSnapType = 'none';
    }
    el.scrollLeft = drag.current.left - dx;
  };
  const onPointerUp = () => {
    drag.current.active = false;
    if (trackRef.current) trackRef.current.style.scrollSnapType = '';
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={className}>
      <div className="gutter flex items-end justify-between gap-8 mb-8 sm:mb-12">
        <div className="min-w-0">{heading}</div>
        <div className={`hidden gap-2.5 shrink-0 ${edges.start && edges.end ? '' : 'sm:flex'}`}>
          <button type="button" className="icon-btn" onClick={() => step(-1)} disabled={edges.start} aria-label={`Previous, ${label}`}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button type="button" className="icon-btn" onClick={() => step(1)} disabled={edges.end} aria-label={`Next, ${label}`}>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (!drag.current.moved) return;
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }}
        className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-[var(--gutter)] scroll-px-[var(--gutter)]"
      >
        {children}
      </div>
      <div className="gutter mt-8 sm:mt-10" aria-hidden="true">
        <span className="relative block h-px bg-current/15">
          <span ref={threadRef} className="stitch absolute inset-x-0 -top-px" style={{ clipPath: 'inset(0 70% 0 0)' }} />
        </span>
      </div>
    </div>
  );
}
