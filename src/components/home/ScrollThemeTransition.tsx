'use client';

import { useRef, type ReactNode } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';

const LIGHT_BG = '#E8E3DB';
const LIGHT_TEXT = '#0A0908';
const DARK_TEXT = '#FDFBF7';

const FEATHER =
  'linear-gradient(to bottom, transparent, black 12vh, black calc(100% - 12vh), transparent)';

/** Fades the wrapped sections from the dark theme to cream and back as they scroll past. */
export default function ScrollThemeTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const stops = [0, 0.15, 0.85, 1];
  const opacity = useTransform(scrollYProgress, stops, [0, 1, 1, 0]);
  const color = useTransform(scrollYProgress, stops, [DARK_TEXT, LIGHT_TEXT, LIGHT_TEXT, DARK_TEXT]);

  return (
    <div ref={ref} className="relative isolate">
      <m.div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundColor: LIGHT_BG, opacity, maskImage: FEATHER, WebkitMaskImage: FEATHER }}
        aria-hidden="true"
      />
      <m.div className="relative z-10" style={{ color }}>
        {children}
      </m.div>
    </div>
  );
}
