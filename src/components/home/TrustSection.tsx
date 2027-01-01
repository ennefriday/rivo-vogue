import type { CSSProperties } from 'react';
import Lines from '@/components/ui/Lines';
import Photo from '@/components/ui/Photo';
import { STATS_LIST, TRUST_PILLARS } from '@/lib/homeData';

export default function TrustSection() {
  return (
    <section className="gutter section">
      <div className="grid lg:grid-cols-12 gap-x-10 gap-y-14 items-center">
        <div className="lg:col-span-6 relative pb-[18%] pr-[14%] sm:pr-[20%]">
          <Photo src="/about/fitting_finishing.jpg" alt="A seamstress pinning the hem of a lace wedding gown during a fitting" sizes="(max-width: 1023px) 86vw, 42vw" parallax className="aspect-[3/4]" />
          <Photo src="/about/dressmaking_progress.jpg" alt="Hands trimming beaded lace" sizes="(max-width: 1023px) 50vw, 25vw" order={3} className="!absolute right-0 bottom-0 w-[52%] aspect-[4/3] outline-[10px] outline-ivory outline" />
        </div>
        <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <Lines lines={['Trusted by women', <>who <em key="e">expect the best</em></>]} />
          <p className="lead mt-6 max-w-[44ch] text-ink/75" data-reveal="up">
            Our Fashion House is built on an unwavering commitment to precision, luxurious fabrics and delivering on our promises, so you never have to worry.
          </p>
          <dl className="mt-10 border-t border-ink/15">
            {TRUST_PILLARS.map((pillar, i) => (
              <div key={pillar.title} className="py-5 border-b border-ink/15 sm:grid sm:grid-cols-5 gap-6" data-reveal="up" style={{ '--i': i } as CSSProperties}>
                <dt className="title sm:col-span-2">{pillar.title}</dt>
                <dd className="mt-1.5 sm:mt-0 sm:col-span-3 text-ink/75">{pillar.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-[clamp(4rem,8vw,8rem)]">
        <span className="stitch" data-reveal="stitch" aria-hidden="true" />
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10 pt-10">
          {STATS_LIST.map((stat, i) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end" data-reveal="up" style={{ '--i': i } as CSSProperties}>
              <dt className="mt-2 text-ink/75">{stat.label}</dt>
              <dd className="font-serif font-[320] text-[clamp(3.25rem,7vw,7rem)] leading-none tracking-[-0.04em]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
