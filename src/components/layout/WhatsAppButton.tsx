'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';

/**
 * Floating chat button, tablet and desktop. The label slides out on hover.
 * Steps aside at the top and bottom of a page, where the page's own buttons are.
 */
export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const { scrollY, innerHeight } = window;
      const remaining = document.documentElement.scrollHeight - innerHeight - scrollY;
      const footer = document.querySelector('footer')?.offsetHeight ?? 0;
      setIsVisible(scrollY > innerHeight * 0.6 && remaining > footer + innerHeight * 0.35);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl('Hello Rivo Vogue, I would like to inquire about your bridal & bespoke services.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rivo Vogue on WhatsApp"
      inert={!isVisible}
      className={`group hidden md:flex fixed bottom-7 right-7 z-30 items-center h-14 min-w-14 rounded-full bg-ivory text-ink shadow-[0_8px_30px_rgb(27_23_20/0.22)] transition-[background-color,color,opacity,scale] duration-500 ease-couture hover:bg-rose-deep hover:text-ivory focus-visible:bg-rose-deep focus-visible:text-ivory ${
        isVisible ? '' : 'opacity-0 scale-50'
      }`}
    >
      <span className="grid grid-cols-[0fr] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] transition-[grid-template-columns] duration-700 ease-couture">
        <span className="overflow-hidden whitespace-nowrap text-[0.9375rem] font-[550]"><span className="pl-6">Chat with us</span></span>
      </span>
      <span className="w-14 flex justify-center"><MessageCircle className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" /></span>
    </a>
  );
}
