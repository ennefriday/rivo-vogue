'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, MessageCircle } from 'lucide-react';
import { BOOKING_HREF, whatsappUrl } from '@/lib/site';

/** Fixed booking bar on phones. Product pages render their own order bar instead. */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith('/store/')) return null;

  return (
    <div className="mobile-action-bar" role="region" aria-label="Quick actions">
      <Link
        href={BOOKING_HREF}
        className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 rounded-full bg-brand-gold text-brand-charcoal font-sans text-sm font-semibold active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
      >
        <Calendar className="w-4 h-4" aria-hidden="true" />
        Book Fitting
      </Link>
      <a
        href={whatsappUrl('Hello Rivo Vogue, I would like to inquire about your bridal & bespoke services.')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 rounded-full border border-brand-gold/50 text-brand-ivory font-sans text-sm font-semibold active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
      >
        <MessageCircle className="w-4 h-4 text-brand-gold" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
