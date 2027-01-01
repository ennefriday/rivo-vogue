import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import AudienceSection from '@/components/home/AudienceSection';
import ServicesSection from '@/components/home/ServicesSection';
import StoreTeaserSection from '@/components/home/StoreTeaserSection';
import TrustSection from '@/components/home/TrustSection';
import PortfolioSection from '@/components/home/PortfolioSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CtaBand from '@/components/ui/CtaBand';
import Page from '@/components/ui/Page';
import Process from '@/components/ui/Process';
import { PROCESS_STEPS, STORE_SHOWCASE_SLUGS } from '@/lib/homeData';
import { getProductBySlug } from '@/lib/storeData';

export const metadata: Metadata = {
  title: 'Rivo Vogue | Luxury Bridal Gown Rentals, Bespoke Tailoring & Fashion Academy in Ughelli, Delta State',
  description:
    'Experience bespoke bridal elegance, cathedral wedding gowns, asoebi harmony, curated designer accessories, and professional fashion academy training in Ughelli, Delta State, Nigeria.',
};

export default function HomePage() {
  const showcase = STORE_SHOWCASE_SLUGS.flatMap((slug) => getProductBySlug(slug) ?? []);

  return (
    <Page>
      <HeroSection />
      <AudienceSection />
      <ServicesSection />
      <StoreTeaserSection products={showcase} />
      <Process steps={PROCESS_STEPS} image="/about/fabric_selection.jpg" />
      <TrustSection />
      <PortfolioSection />
      <TestimonialsSection />
      <CtaBand
        lines={['Ready to look', <em key="b">your best?</em>]}
        text="Whether it's your wedding day or you just want a perfectly tailored outfit, we're here to make it happen. Visit our salon or send us a message today."
        image="/portfolio/bride3.webp"
        imgClassName="object-[50%_20%]"
      />
    </Page>
  );
}
