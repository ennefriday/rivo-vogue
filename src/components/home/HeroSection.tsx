import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Calendar } from 'lucide-react';
import BackgroundVideo from '@/components/ui/BackgroundVideo';
import { BOOKING_HREF } from '@/lib/site';

const VIDEO_BASE = 'https://res.cloudinary.com/dwrcqtkjc/video/upload';
const VIDEO_ID = 'v1787327149/back_y9hsvh.mp4';

const VALUE_PROPOSITION =
  'From unforgettable wedding gowns to perfectly sculpted asoebi and everyday elegance, we create quality fashion tailored to your body, your style, and your budget — so you always feel confident in what you wear.';

const GOLD_WORDS = /wedding|gown|asoebi|confident/i;
const GRADIENT_WORDS = /quality|fashion|budget|style/i;

function wordClass(word: string) {
  if (GOLD_WORDS.test(word)) return 'italic text-brand-gold';
  if (GRADIENT_WORDS.test(word)) {
    return 'font-medium text-transparent bg-clip-text bg-gradient-to-r from-brand-ivory to-brand-gold';
  }
  return '';
}

export default function HeroSection() {
  return (
    <>
      <section className="relative min-h-[100svh] flex items-end justify-start overflow-hidden bg-brand-charcoal text-brand-ivory pt-32 pb-28 md:pb-16 px-6 sm:px-8 lg:px-12">
        {/* The still shows immediately; the video fades in over it once the page has loaded. */}
        <Image
          src="/media/hero-poster.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 767px) 178vh, 100vw"
          className="object-cover"
        />
        <BackgroundVideo
          src={`${VIDEO_BASE}/q_auto:good,vc_h264,ac_none/${VIDEO_ID}`}
          mobileSrc={`${VIDEO_BASE}/c_fill,ar_9:16,h_768,q_auto:good,vc_h264,ac_none/${VIDEO_ID}`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-transparent pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-brand-charcoal to-transparent pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 w-full max-w-[1240px] mx-auto flex flex-col items-start pb-8">
          <h1 className="hero-rise font-serif text-[clamp(2.25rem,4.5vw,4rem)] font-light tracking-[-0.02em] leading-[1.05] text-brand-ivory max-w-4xl text-left">
            Your Destination for Bridal Wear & Bespoke Fashion <br className="hidden sm:inline" />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-ivory via-brand-gold to-brand-ivory">
              in Delta State.
            </span>
          </h1>

          <div className="hero-rise flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-8 w-full sm:w-auto">
            <Link
              href={BOOKING_HREF}
              className="inline-flex items-center justify-center gap-2.5 min-h-12 px-7 rounded-full bg-brand-gold text-brand-charcoal font-sans text-sm font-semibold transition-colors duration-300 hover:bg-brand-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Book a Fitting
            </Link>
            <div className="flex gap-3 sm:gap-4">
              <Link
                href="/services"
                className="flex-1 sm:flex-none inline-flex items-center justify-center min-h-12 px-5 sm:px-7 rounded-full border border-brand-ivory/40 bg-brand-charcoal/40 text-brand-ivory font-sans text-sm font-medium whitespace-nowrap transition-colors duration-300 hover:border-brand-gold hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
              >
                Our Services
              </Link>
              <Link
                href="/store"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 min-h-12 px-5 sm:px-4 rounded-full border border-brand-ivory/40 bg-brand-charcoal/40 sm:border-transparent sm:bg-transparent text-brand-ivory font-sans text-sm font-medium whitespace-nowrap transition-colors duration-300 hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
              >
                Visit Store
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Value Proposition ─── */}
      <section className="relative bg-brand-charcoal text-brand-ivory pt-20 sm:pt-24 lg:pt-32 xl:pt-40 pb-20 sm:pb-24 px-6 sm:px-8 lg:px-12 flex justify-center items-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 xl:w-56 xl:h-56">
          <Image
            src="/badge.png"
            alt=""
            fill
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 160px, 224px"
            className="object-contain"
          />
        </div>

        <p className="max-w-[1000px] text-center relative z-10 !font-serif !text-[clamp(1.5rem,4vw,3.25rem)] !leading-[1.35] tracking-wide">
          {VALUE_PROPOSITION.split(' ').map((word, i) => (
            <span key={i}>
              <span className={`reveal-word ${wordClass(word)}`}>{word}</span>{' '}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
