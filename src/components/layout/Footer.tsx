import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { servicesList } from '@/lib/servicesData';
import { PHONE_HREF, whatsappUrl } from '@/lib/site';

const PAGES = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Store', href: '/store' },
  { label: 'Academy', href: '/services/fashion-academy' },
  { label: 'Contact', href: '/contact' },
];

const ICON = { className: 'w-5 h-5', viewBox: '0 0 24 24', 'aria-hidden': true } as const;
const STROKE = { ...ICON, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg {...STROKE}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  { label: 'WhatsApp', href: whatsappUrl('Hello Rivo Vogue'), icon: <MessageCircle className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" /> },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: <svg {...STROKE}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com',
    icon: (
      <svg {...ICON} fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.81 4.47c1.76-1.74 2.33-4.29 2.33-6.66V8.75a8.16 8.16 0 0 0 4.85 1.57v-3.5a4.85 4.85 0 0 1-1.4-.13z" />
      </svg>
    ),
  },
];

const linkClass = 'link link-bare !font-normal text-ivory/80 hover:text-ivory !py-2';

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory overflow-hidden">
      <div className="gutter pt-16 sm:pt-24 grid gap-x-10 gap-y-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image src="/media/crest.webp" alt="" width={360} height={432} sizes="80px" className="w-16 h-auto" />
          <p className="display-3 mt-7 max-w-[18ch]">Cut, stitched and fitted in Ughelli, Delta State.</p>
          <ul className="mt-8 flex gap-3">
            {SOCIALS.map(({ label, href, icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Rivo Vogue on ${label}`} className="icon-btn !w-12 !h-12">
                  {icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-4 grid grid-cols-2 gap-x-6">
          <ul>
            {PAGES.map(({ label, href }) => (
              <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
            ))}
          </ul>
          <ul>
            {servicesList.slice(0, 6).map(({ slug, title }) => (
              <li key={slug}><Link href={`/services/${slug}`} className={`${linkClass} leading-snug`}>{title}</Link></li>
            ))}
          </ul>
        </nav>

        <address className="md:col-span-3 not-italic text-ivory/80 space-y-5">
          <p>109 Upper Afiesere Rd,<br />Ughelli 333105, Delta</p>
          <p>
            <a href={PHONE_HREF} className={linkClass}>0708 883 5025</a><br />
            <a href="mailto:concierge@rivovogue.com" className={linkClass}>concierge@rivovogue.com</a>
          </p>
          <p>Monday to Friday, 9am to 6pm<br />Saturday, 10am to 6pm<br />Sunday by appointment</p>
        </address>
      </div>

      <div className="gutter mt-16 sm:mt-24">
        <span className="stitch" data-reveal="stitch" aria-hidden="true" />
        <p className="wordmark-rise flex justify-between overflow-hidden pt-4 sm:pt-6 font-serif font-[420] uppercase leading-[0.86] text-[clamp(3.1rem,15.4vw,18rem)] tracking-[-0.03em] select-none" aria-hidden="true">
          <span className="text-gold" style={{ '--i': 0 } as CSSProperties}>Rivo</span>
          <span className="text-rose" style={{ '--i': 1 } as CSSProperties}>Vogue</span>
        </p>
      </div>
      <p className="gutter pt-6 pb-28 md:pb-8 text-sm text-ivory/65">&copy; {new Date().getFullYear()} Rivo Vogue. All rights reserved.</p>
    </footer>
  );
}
