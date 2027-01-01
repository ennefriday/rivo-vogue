import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BOOKING_HREF, whatsappUrl } from '@/lib/site';
import Lines from './Lines';
import Photo from './Photo';

interface CtaBandProps {
  lines: ReactNode[];
  text: string;
  image: string;
  imgClassName?: string;
  children?: ReactNode;
}

/** Full-width closing invitation. */
export default function CtaBand({ lines, text, image, imgClassName, children }: CtaBandProps) {
  return (
    <section className="relative flex items-end min-h-[85svh] bg-ink text-ivory overflow-hidden">
      <Photo src={image} alt="" sizes="100vw" parallax reveal={false} className="!absolute inset-0" imgClassName={imgClassName} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" aria-hidden="true" />
      <div className="relative gutter w-full pt-40 pb-16 sm:pb-24 grid lg:grid-cols-12 gap-8 items-end">
        <Lines lines={lines} className="display-1 lg:col-span-8" />
        <div className="lg:col-span-4" data-reveal="up">
          <p className="lead max-w-[38ch] text-ivory/85">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={BOOKING_HREF} className="btn btn-light flex-1 sm:flex-none">
              Book a fitting <ArrowRight aria-hidden="true" />
            </Link>
            {children ?? (
              <a
                href={whatsappUrl('Hello Rivo Vogue, I would like to inquire about a bridal or bespoke consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line-light flex-1 sm:flex-none"
              >
                Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
