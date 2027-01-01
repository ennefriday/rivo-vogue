import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PackageList from '@/components/services/PackageList';
import CtaBand from '@/components/ui/CtaBand';
import Faq from '@/components/ui/Faq';
import Morph from '@/components/ui/Morph';
import Page from '@/components/ui/Page';
import PageHero from '@/components/ui/PageHero';
import Photo from '@/components/ui/Photo';
import Process from '@/components/ui/Process';
import { PROMO_PACKAGES } from '@/lib/promoPackages';
import { globalServicesFaqs, servicesList } from '@/lib/servicesData';

export const metadata: Metadata = {
  title: 'Our Services | Rivo Vogue',
  description: 'Explore Rivo Vogue\'s premium services, from bespoke couture and bridal gown rentals to our fashion academy and professional ushering.',
};

const SERVICE_PAGE_STEPS = [
  {
    step: '01',
    title: 'Choose Your Package',
    description: 'Browse our promo packages and select the one that suits your style and budget.',
  },
  {
    step: '02',
    title: 'Book & Confirm',
    description: 'Contact us to check availability for your event date and reserve your package.',
  },
  {
    step: '03',
    title: 'Make Payment',
    description: 'Pay the required amount to secure your booking.',
  },
  {
    step: '04',
    title: 'Attend Your Fitting',
    description: 'Come in for your fitting and any necessary adjustments.',
  },
  {
    step: '05',
    title: 'Pick Up & Shine',
    description: 'Collect your complete package and look stunning on your special day.',
  },
  {
    step: '06',
    title: 'Return After Your Event',
    description: 'Return all rented items at the agreed time.',
  },
];

// Large and small frames alternate sides down the page.
const PLACEMENT = [
  'lg:col-span-7',
  'lg:col-span-4 lg:col-start-9 lg:mt-56',
  'lg:col-span-5 lg:col-start-2',
  'lg:col-span-5 lg:col-start-8 lg:mt-40',
  'lg:col-span-7',
  'lg:col-span-4 lg:col-start-9 lg:mt-56',
  'lg:col-span-8 lg:col-start-3',
];

export default function ServicesPage() {
  return (
    <Page>
      <PageHero
        lines={['Crafting elegance,', <em key="s">one stitch at a time</em>]}
        text="From bespoke bridal couture to our professional fashion academy, explore everything Rivo Vogue has to offer."
        image="/service.webp"
        imageAlt="Gowns, fabric and sketches laid out in an ivory fitting room"
      />

      <section className="gutter section grid lg:grid-cols-12 gap-x-10 gap-y-14 lg:gap-y-20">
        {servicesList.map((service, i) => (
          <Link key={service.slug} href={`/services/${service.slug}`} className={`group block ${PLACEMENT[i]}`}>
            <Morph name={`service-${service.slug}`}>
              <div>
                <Photo src={service.coverImage} alt="" sizes="(max-width: 1023px) 100vw, 58vw" className={i === 6 ? 'aspect-[4/5] sm:aspect-[16/10]' : 'aspect-[4/5]'} imgClassName="object-[50%_20%]" />
              </div>
            </Morph>
            <div className="mt-6 flex items-start justify-between gap-6" data-reveal="up" style={{ '--i': 1 } as CSSProperties}>
              <div>
                <h2 className="display-3">{service.title}</h2>
                <p className="mt-2 max-w-[42ch] text-ink/75">{service.shortDescription}</p>
              </div>
              <ArrowRight className="w-6 h-6 mt-1.5 shrink-0 transition-transform duration-700 ease-couture group-hover:translate-x-2" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </section>

      <div className="bg-shell/60">
        <PackageList packages={PROMO_PACKAGES} lines={['Special rental', <em key="p">promo packages</em>]} text="You don't need to break a bank to look exquisite on your big day. Enjoy our promo and save more money." />
      </div>
      <Process steps={SERVICE_PAGE_STEPS} image="/about/bridal_craftsmanship.jpg" lines={['How renting', <em key="w">works</em>]} />
      <Faq items={globalServicesFaqs} />
      <CtaBand
        lines={['Book your private', <em key="c">consultation</em>]}
        text="Not sure which service fits your needs? Tell us about your day and we will point you to the right one."
        image="/portfolio/bride1.webp"
        imgClassName="object-[50%_18%]"
      />
    </Page>
  );
}
