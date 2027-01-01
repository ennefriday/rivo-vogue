'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BOOKING_HREF, whatsappUrl } from '@/lib/site';

/** Booking bar on phones, shown once the page's own buttons have scrolled away. Product pages have an order bar instead. */
export default function MobileActionBar() {
  const pathname = usePathname();
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/store/')) return null;

  return (
    <div className="action-bar" data-hidden={!isPastHero} role="region" aria-label="Quick actions">
      <Link href={BOOKING_HREF} className="btn btn-ink flex-1 !min-h-12 !px-3">Book a fitting</Link>
      <a
        href={whatsappUrl('Hello Rivo Vogue, I would like to inquire about your bridal & bespoke services.')}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-line flex-1 !min-h-12 !px-3"
      >
        WhatsApp
      </a>
    </div>
  );
}
