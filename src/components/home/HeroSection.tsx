import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BackgroundVideo from '@/components/ui/BackgroundVideo';
import Lines from '@/components/ui/Lines';
import { BOOKING_HREF } from '@/lib/site';

const VIDEO_BASE = 'https://res.cloudinary.com/dwrcqtkjc/video/upload';
const VIDEO_ID = 'v1787327149/back_y9hsvh.mp4';

const STATEMENT =
  'From unforgettable wedding gowns to perfectly sculpted asoebi and everyday elegance, we create quality fashion tailored to your body, your style and your budget, so you always feel confident in what you wear.';
const ACCENT = /^(wedding|gowns|asoebi|confident)/i;

export default function HeroSection() {
  return (
    <>
      <section className="relative h-[100svh] min-h-[36rem] text-ivory">
        {/* The picture draws in to a frame as the page scrolls. */}
        <div className="hero-frame absolute inset-0 overflow-hidden bg-ink">
          <div className="enter-zoom absolute inset-0">
            {/* The still shows immediately; the video fades in over it once the page has loaded. */}
            <Image src="/media/hero-poster.webp" alt="" fill preload sizes="(max-width: 767px) 178vh, 100vw" className="object-cover" />
            <BackgroundVideo
              src={`${VIDEO_BASE}/q_auto:good,vc_h264,ac_none/${VIDEO_ID}`}
              mobileSrc={`${VIDEO_BASE}/c_fill,ar_9:16,h_768,q_auto:good,vc_h264,ac_none/${VIDEO_ID}`}
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(27_23_20/0.45),transparent_22%,transparent_40%,rgb(27_23_20/0.86))]" aria-hidden="true" />
        </div>

        <div className="hero-copy relative h-full gutter flex flex-col justify-end pb-9 sm:pb-14">
          <div className="grid lg:grid-cols-12 gap-x-10 gap-y-7 items-end">
            <Lines
              as="h1"
              onLoad
              className="lg:col-span-8 font-serif font-[320] text-[clamp(1.95rem,9.1vw,3.25rem)] sm:text-[clamp(3.25rem,5.5vw,5.75rem)] leading-[1] tracking-[-0.03em]"
              lines={['Your destination for', 'bridal wear & bespoke', <>fashion <em key="d">in Delta State</em></>]}
            />
            <div className="enter-fade lg:col-span-4 flex flex-wrap lg:justify-end gap-3" style={{ '--i': 2 } as CSSProperties}>
              <Link href={BOOKING_HREF} className="btn btn-light flex-1 sm:flex-none">
                Book a fitting <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn btn-line-light flex-1 sm:flex-none">Our services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="gutter pt-16 sm:pt-28 pb-[clamp(4rem,9vw,9rem)]">
        <p className="mx-auto max-w-[24em] text-center font-serif font-[320] text-[clamp(1.65rem,3.7vw,3.6rem)] leading-[1.24] tracking-[-0.02em]">
          {STATEMENT.split(' ').map((word, i) => (
            <span key={i}>
              <span className={`word ${ACCENT.test(word) ? 'italic text-rose-deep' : ''}`}>{word}</span>{' '}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
