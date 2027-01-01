'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/** Marks every [data-reveal] element with data-in the first time it scrolls into view. */
export default function RevealObserver() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  // Only the landing page waits for the logo opening. Later pages enter straight away.
  useLayoutEffect(() => {
    if (pathname !== firstPath.current) delete document.documentElement.dataset.intro;
  }, [pathname]);

  useEffect(() => {
    window.__revealReady = true;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = '';
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    const scan = (root: ParentNode) =>
      root.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => io.observe(el));

    scan(document);
    // Covers route changes and filtered lists.
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches('[data-reveal]')) io.observe(node);
          scan(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
