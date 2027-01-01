import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ServiceGallery from '@/components/services/ServiceGallery';
import CtaBand from '@/components/ui/CtaBand';
import Lines from '@/components/ui/Lines';
import Page from '@/components/ui/Page';
import PageHero from '@/components/ui/PageHero';
import Photo from '@/components/ui/Photo';
import { aboutHeroData, founderData, ourStoryData, ourValuesData, statsData, visionMissionData, workshopGalleryData } from '@/lib/aboutData';

export const metadata: Metadata = {
  title: 'About Us | Rivo Vogue',
  description: "Learn about Rivo Vogue, Ughelli's premier destination for luxury bridal wear, bespoke fashion, and fashion academy.",
};

// Landscape photographs, so wider frames than the bridal galleries.
const WORKSHOP_LAYOUT = [
  'sm:col-span-12 aspect-[4/3] sm:aspect-[2/1]',
  'sm:col-span-7 aspect-[4/3]',
  'sm:col-span-5 aspect-[3/4] sm:mt-24',
  'sm:col-span-7 aspect-[4/3]',
  'sm:col-span-5 aspect-[3/4] sm:-mt-10',
  'sm:col-span-12 aspect-[4/3] sm:aspect-[2/1]',
];

export default function AboutPage() {
  const [opening, ...rest] = ourStoryData.paragraphs;

  return (
    <Page>
      <PageHero
        lines={['Made by hand,', <em key="u">made in Ughelli</em>]}
        text={aboutHeroData.description}
        image={aboutHeroData.image}
        imageAlt="A lace wedding gown on a dress form beside a sewing machine and sketches"
      />

      <section className="gutter section grid lg:grid-cols-12 gap-x-10 gap-y-10">
        <p className="lg:col-span-9 font-serif font-[320] text-[clamp(1.55rem,3.2vw,3.1rem)] leading-[1.24] tracking-[-0.02em]">
          {opening.split(' ').map((word, i) => (
            <span key={i}><span className="word">{word}</span> </span>
          ))}
        </p>
        <div className="lg:col-span-6 lg:col-start-7 space-y-6 lead text-ink/80" data-reveal="up">
          {rest.map((paragraph) => <p key={paragraph.slice(0, 20)}>{paragraph}</p>)}
        </div>
      </section>

      <section className="bg-shell">
        <div className="grid lg:grid-cols-2">
          <Photo src={founderData.image} alt={`${founderData.name}, founder of Rivo Vogue`} sizes="(max-width: 1023px) 100vw, 50vw" parallax className="aspect-[4/5] lg:aspect-auto lg:min-h-[56rem]" imgClassName="object-[50%_25%]" />
          <div className="gutter section self-center">
            <Lines lines={['We didn’t start this', 'to build', <em key="b">another brand.</em>]} />
            <div className="mt-8 space-y-5 lead max-w-[46ch] text-ink/80" data-reveal="up">
              <p>
                I started this because I got tired of watching women compromise on their big days. Every bride I talked to had the same problem: a vision of what they wanted to look like, and no way to bring it to life without endless stress and subpar results.
              </p>
              <p>
                That&rsquo;s the gap we built this to close. A team that understands what actually makes a woman feel her most powerful, confident self on her most important days.
              </p>
            </div>
            <p className="mt-10" data-reveal="up">
              <span className="block font-serif italic text-[2rem] leading-none">{founderData.name}</span>
              <span className="block mt-3 text-ink/75">{founderData.role}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="gutter section grid md:grid-cols-2 gap-x-10 gap-y-14">
        {[visionMissionData.vision, visionMissionData.mission].map((item) => (
          <div key={item.title}>
            <span className="stitch" data-reveal="stitch" aria-hidden="true" />
            <Lines lines={[item.title]} className="display-3 mt-8" />
            <p className="lead mt-4 max-w-[50ch] text-ink/75" data-reveal="up">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="bg-ink text-ivory">
        <div className="gutter section">
          <Lines lines={['What we', <em key="b">believe in</em>]} />
          <ul className="mt-12 sm:mt-20 border-t border-ivory/20">
            {ourValuesData.values.map((value) => (
              <li key={value.id} className="group grid md:grid-cols-12 gap-x-10 gap-y-2 py-8 sm:py-10 border-b border-ivory/20" data-reveal="up">
                <h3 className="md:col-span-7 font-serif font-[330] text-[clamp(1.7rem,3.6vw,3.5rem)] leading-[1.05] tracking-[-0.025em] transition-[translate,color] duration-700 ease-couture group-hover:translate-x-4 group-hover:text-gold">
                  {value.title}
                </h3>
                <p className="md:col-span-5 self-center max-w-[46ch] text-ivory/80">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="gutter section">
        <Lines lines={['Inside the', <em key="h">fashion house</em>]} className="display-2 mb-10 sm:mb-16" />
        <ServiceGallery images={workshopGalleryData.images} layout={WORKSHOP_LAYOUT} showCaptions />
      </section>

      <section className="bg-blush">
        <dl className="gutter section grid sm:grid-cols-3 gap-10">
          {statsData.map((stat, i) => (
            <div key={stat.id} className="flex flex-col-reverse justify-end" data-reveal="up" style={{ '--i': i } as CSSProperties}>
              <dt className="mt-3 text-ink/75">{stat.label}</dt>
              <dd className="font-serif font-[320] text-[clamp(3.75rem,9vw,9rem)] leading-none tracking-[-0.045em]">{stat.value.toLocaleString('en-NG')}{stat.suffix}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CtaBand
        lines={['Let’s create', <em key="l">your perfect look</em>]}
        text="Or start your own fashion journey with our academy."
        image="/about/finished.webp"
      >
        <Link href="/services/fashion-academy" className="btn btn-line-light flex-1 sm:flex-none">About the academy</Link>
      </CtaBand>
    </Page>
  );
}
