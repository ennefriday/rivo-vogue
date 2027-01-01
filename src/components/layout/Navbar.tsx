'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { BOOKING_HREF, PHONE_HREF, whatsappUrl } from '@/lib/site';
import { servicesList } from '@/lib/servicesData';
import Logo from './Logo';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Store', href: '/store' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isAtTop, setIsAtTop] = useState(true);
  const [isHidden, setIsHidden] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const menuRef = useRef<HTMLDialogElement>(null);

  const isOverPhoto = pathname === '/' && isAtTop && !isPanelOpen;
  // Service pages open on a photograph, so the header keeps a solid background there.
  const isSolid = !isAtTop || isPanelOpen || pathname.startsWith('/services/');
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsAtTop(y < 40);
      if (Math.abs(y - last) > 6) {
        setIsHidden(y > last && y > 160);
        if (y > last) setIsPanelOpen(false);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsPanelOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const closeAll = () => {
    setIsPanelOpen(false);
    menuRef.current?.close();
  };

  return (
    <>
      <header
        onMouseLeave={() => setIsPanelOpen(false)}
        style={{ viewTransitionName: 'site-header' }}
        className={`fixed inset-x-0 top-0 z-40 transition-[translate,background-color,color] duration-700 ease-couture focus-within:translate-y-0 ${
          isHidden && !isPanelOpen ? '-translate-y-full' : ''
        } ${isOverPhoto ? 'text-ivory' : 'text-ink'} ${isSolid ? 'bg-ivory' : 'bg-transparent'}`}
      >
        <div className={`gutter flex items-center justify-between transition-[padding] duration-700 ease-couture ${isAtTop ? 'py-5 lg:py-7' : 'py-3.5'}`}>
          <Link href="/" aria-label="Rivo Vogue, home" onClick={closeAll}>
            <Logo tone={isOverPhoto ? 'light' : 'dark'} />
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-9 xl:gap-11 text-[0.9375rem]">
            {LINKS.map(({ label, href }) =>
              href === '/services' ? (
                <span key={href} className="inline-flex items-center gap-1" onMouseEnter={() => setIsPanelOpen(true)}>
                  <Link href={href} onClick={closeAll} className="link link-bare" aria-current={isActive(href) ? 'page' : undefined}>
                    {label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsPanelOpen((v) => !v)}
                    aria-expanded={isPanelOpen}
                    aria-controls="services-panel"
                    aria-label="Show all services"
                    className="p-1.5"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform duration-500 ease-couture ${isPanelOpen ? 'rotate-180' : ''}`} />
                  </button>
                </span>
              ) : (
                <Link
                  key={href}
                  href={href}
                  onClick={closeAll}
                  onMouseEnter={() => setIsPanelOpen(false)}
                  className="link link-bare"
                  aria-current={isActive(href) ? 'page' : undefined}
                >
                  {label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={BOOKING_HREF}
              onClick={closeAll}
              className={`btn !hidden sm:!inline-flex !min-h-11 !px-6 ${isOverPhoto ? 'btn-line-light' : 'btn-ink'}`}
            >
              Book a fitting
            </Link>
            <button
              type="button"
              onClick={() => menuRef.current?.showModal()}
              aria-haspopup="dialog"
              aria-label="Open menu"
              className="lg:hidden -mr-2 w-12 h-12 flex flex-col items-end justify-center gap-[7px] pr-2"
            >
              <span className="block h-[1.5px] w-7 bg-current" />
              <span className="block h-[1.5px] w-5 bg-current" />
            </button>
          </div>
        </div>

        {/* Services panel */}
        <div
          id="services-panel"
          inert={!isPanelOpen}
          className={`hidden lg:grid transition-[grid-template-rows] duration-700 ease-couture ${isPanelOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <div className="overflow-hidden">
            <div className="gutter grid grid-cols-12 gap-10 pt-6 pb-12 border-t border-ink/10">
              <ul className="col-span-8 columns-2 gap-10">
                {servicesList.map((service, i) => (
                  <li key={service.slug} className="break-inside-avoid border-b border-ink/10">
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={closeAll}
                      onMouseEnter={() => setPreview(i)}
                      onFocus={() => setPreview(i)}
                      className="group flex items-center justify-between py-4"
                    >
                      <span className="title transition-[translate,color] duration-500 ease-couture group-hover:translate-x-2 group-hover:text-rose-deep">
                        {service.title}
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-3 transition-all duration-500 ease-couture group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="col-span-4 relative min-h-64 overflow-hidden bg-shell" aria-hidden="true">
                {servicesList.map((service, i) => (
                  <Image
                    key={service.slug}
                    src={service.coverImage}
                    alt=""
                    fill
                    sizes="30vw"
                    className={`object-cover object-[50%_25%] transition-[opacity,scale] duration-700 ease-couture ${i === preview ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Phone and tablet menu */}
      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="sheet fixed inset-0 m-0 w-screen h-dvh max-w-none max-h-none bg-ink text-ivory overflow-y-auto overscroll-contain"
      >
        <div className="gutter min-h-full flex flex-col py-5">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={closeAll} aria-label="Rivo Vogue, home"><Logo tone="light" /></Link>
            <button type="button" onClick={closeAll} aria-label="Close menu" className="icon-btn !w-12 !h-12">
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav aria-label="Menu" className="mt-10">
            <ul>
              {LINKS.map(({ label, href }, i) => (
                <li key={href} className="sheet-item border-b border-ivory/15" style={{ '--i': i } as CSSProperties}>
                  {href === '/services' ? (
                    <details className="faq !border-0" style={{ '--faq-hover': 'var(--color-gold)' } as CSSProperties}>
                      <summary className="!py-4">
                        <span className="font-serif text-[2.5rem] leading-tight tracking-[-0.02em] font-[330]">{label}</span>
                        <span className="cross" aria-hidden="true" />
                      </summary>
                      <ul className="pb-5">
                        {[{ slug: '', title: 'All services' }, ...servicesList].map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services${s.slug && `/${s.slug}`}`} onClick={closeAll} className="flex items-center min-h-12 text-ivory/85">
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={href}
                      onClick={closeAll}
                      aria-current={isActive(href) ? 'page' : undefined}
                      className="block py-4 font-serif text-[2.5rem] leading-tight tracking-[-0.02em] font-[330] aria-[current=page]:text-gold"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="sheet-item mt-auto pt-10" style={{ '--i': 6 } as CSSProperties}>
            <p className="text-ivory/75">109 Upper Afiesere Rd, Ughelli, Delta State</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={whatsappUrl('Hello Rivo Vogue, I would like to book an appointment')} target="_blank" rel="noopener noreferrer" className="btn btn-light !px-3">
                WhatsApp
              </a>
              <a href={PHONE_HREF} className="btn btn-line-light !px-3">Call us</a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
