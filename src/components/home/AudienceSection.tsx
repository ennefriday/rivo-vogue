'use client';

import Image from 'next/image';
import { m as motion } from 'framer-motion';
import { GownBadgeIcon } from '@/components/icons/GownBadgeIcon';
import { AUDIENCE_LIST } from '@/lib/homeData';
import { coutureEase } from '@/lib/animations';

// Staggered columns on tablet and desktop.
const COLUMN_OFFSETS = ['md:-mt-12', 'md:mt-16', 'md:mt-4'];

export default function AudienceSection() {
  return (
    <section className="relative py-16 sm:py-28 bg-brand-charcoal text-brand-ivory md:px-6 lg:px-12 border-t border-brand-gold/10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: coutureEase }}
          className="max-w-4xl px-6 md:px-0 pb-8 md:pb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <GownBadgeIcon className="w-3.5 h-3.5 text-brand-pink" />
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-brand-pink font-medium">
              For Women Who Know Their Style
            </span>
          </div>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.15] tracking-tight">
            Quality fashion for every occasion, thoughtfully made around you.
          </h2>
        </motion.div>

        {/* Swipeable row on phones, staggered grid from tablet up */}
        <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-4 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar px-6 md:px-0 scroll-px-6 md:pt-12 md:pb-16">
          {AUDIENCE_LIST.map((item, index) => (
            <article
              key={item.id}
              className={`group relative shrink-0 snap-start w-[78vw] max-w-[340px] md:w-auto md:max-w-none aspect-[3/4] overflow-hidden rounded-lg md:rounded-none bg-brand-ivory/5 ${COLUMN_OFFSETS[index % 3]}`}
            >
              <Image
                src={item.imageSrc}
                alt=""
                fill
                sizes="(max-width: 767px) 78vw, 33vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 via-45% to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <h3 className="font-serif !text-2xl lg:!text-3xl font-light mb-2">{item.title}</h3>
                <p className="font-sans !text-base text-brand-ivory/90 font-light leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
