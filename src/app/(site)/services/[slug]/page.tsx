import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getServiceBySlug, servicesList } from '@/lib/servicesData';
import AcademyForm from '@/components/services/AcademyForm';
import GownCollections from '@/components/services/GownCollections';
import PackageList from '@/components/services/PackageList';
import ServiceGallery from '@/components/services/ServiceGallery';
import ServiceHero from '@/components/services/ServiceHero';
import { RelatedProducts } from '@/components/store/RelatedProducts';
import BackgroundVideo from '@/components/ui/BackgroundVideo';
import CtaBand from '@/components/ui/CtaBand';
import Faq from '@/components/ui/Faq';
import Lines from '@/components/ui/Lines';
import Page from '@/components/ui/Page';
import Photo from '@/components/ui/Photo';
import Process from '@/components/ui/Process';
import { PROMO_PACKAGES } from '@/lib/promoPackages';
import { storeProducts } from '@/lib/storeData';

const ACADEMY_TOPICS = [
  'Expert-led pattern drafting and garment construction',
  'Fashion illustration and creative design',
  'Fabric sourcing and textile knowledge',
  'Fashion business management and branding',
];

/** Photograph beside the process steps. */
const PROCESS_IMAGE: Record<string, string> = {
  'wedding-gowns': '/about/finished.webp',
  'bridal-accessories': '/about/dressmaking_progress.jpg',
  'asoebi-specialization': '/about/fabric_selection.jpg',
  'custom-tailoring': '/about/bridal_craftsmanship.jpg',
  'designer-bags-shoes': '/store/shoes/shoe_7.jpg',
  'luxury-perfumes': '/services/luxury_perfume_hero.jpg',
};

/** Closing photograph for each service. */
const CTA_IMAGE: Record<string, string> = {
  'wedding-gowns': '/portfolio/bride2.webp',
  'bridal-accessories': '/portfolio/bride4.webp',
  'asoebi-specialization': '/whofor/bride-train.webp',
  'custom-tailoring': '/about/fashion_workspace.jpg',
  'designer-bags-shoes': '/sercard/bagandshoes.webp',
  'luxury-perfumes': '/sercard/perfume.webp',
  'fashion-academy': '/services/academy_students.jpg',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  
  if (!service) {
    return {
      title: 'Service Not Found | Rivo Vogue',
    };
  }

  return {
    title: `${service.title} | Rivo Vogue Services`,
    description: service.shortDescription,
  };
}

export async function generateStaticParams() {
  return servicesList.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const isAcademy = slug === 'fashion-academy';
  const shopProducts =
    slug === 'designer-bags-shoes'
      ? storeProducts.filter((p) => p.category === 'Bags' || p.category === 'Shoes').slice(6, 18)
      : slug === 'luxury-perfumes'
        ? storeProducts.filter((p) => p.category === 'Perfumes')
        : [];

  return (
    <Page>
      <ServiceHero service={service}>
        {shopProducts.length > 0 && <Link href="/store" className="btn btn-ink">Shop the collection <ArrowRight aria-hidden="true" /></Link>}
        {isAcademy && <a href="#register" className="btn btn-ink">Register now <ArrowRight aria-hidden="true" /></a>}
        {slug === 'wedding-gowns' && <a href="#collections" className="btn btn-ink">See the gowns <ArrowRight aria-hidden="true" /></a>}
        {slug === 'bridal-accessories' && <a href="#packages" className="btn btn-ink">See the packages <ArrowRight aria-hidden="true" /></a>}
        {(slug === 'asoebi-specialization' || slug === 'custom-tailoring') && (
          <Link href="/contact#whatsapp" className="btn btn-ink">Book a consultation <ArrowRight aria-hidden="true" /></Link>
        )}
      </ServiceHero>

      <section className="gutter section grid lg:grid-cols-12 gap-x-10 gap-y-14 items-center">
        <p className={`font-serif font-[320] text-[clamp(1.55rem,3.2vw,3.1rem)] leading-[1.24] tracking-[-0.02em] ${service.videoOverview ? 'lg:col-span-7' : 'lg:col-span-10'}`}>
          {service.fullDescription.split(' ').map((word, i) => (
            <span key={i}><span className="word">{word}</span> </span>
          ))}
        </p>
        {service.videoOverview && (
          <div className="lg:col-span-4 lg:col-start-9" data-reveal="up">
            <div className="relative mx-auto w-[78%] sm:w-80 lg:w-full max-w-sm aspect-[9/15] overflow-hidden bg-shell">
              <Image src="/media/portfolio-1-poster.webp" alt="" fill sizes="24rem" className="object-cover" />
              <BackgroundVideo src={service.videoOverview.src} />
            </div>
          </div>
        )}
      </section>

      {isAcademy && (
        <section className="gutter pb-[clamp(4.5rem,10vw,10rem)] grid lg:grid-cols-12 gap-x-10 gap-y-12 items-center">
          <Photo src="/services/academy_workshop.jpg" alt="An instructor guiding a student through pattern cutting" sizes="(max-width: 1023px) 100vw, 58vw" parallax className="lg:col-span-7 aspect-[4/3]" />
          <div className="lg:col-span-5 lg:pl-8">
            <Lines lines={['Master the art', <em key="c">of couture</em>]} />
            <p className="lead mt-6 text-ink/75" data-reveal="up">
              Our academy is about building a thriving fashion brand as well as learning to sew. We combine practical, hands-on technique with modern business strategy.
            </p>
            <ul className="mt-8 border-t border-ink/15">
              {ACADEMY_TOPICS.map((topic) => <li key={topic} className="title py-4 border-b border-ink/15" data-reveal="up">{topic}</li>)}
            </ul>
          </div>
        </section>
      )}

      {slug === 'wedding-gowns' && <GownCollections />}

      {!isAcademy && service.galleryImages.length > 0 && (
        <section className="gutter pb-[clamp(4.5rem,10vw,10rem)]">
          <Lines lines={['From our', <em key="p">portfolio</em>]} className="display-2 mb-10 sm:mb-16" />
          <ServiceGallery images={service.galleryImages} />
        </section>
      )}

      {shopProducts.length > 0 && <RelatedProducts products={shopProducts} lines={['In the store', <em key="n">right now</em>]} />}

      {slug === 'bridal-accessories' && (
        <PackageList packages={PROMO_PACKAGES} lines={['Special rental', <em key="p">promo packages</em>]} text="You don't need to break a bank to look exquisite on your big day. Enjoy our promo and save more money." />
      )}

      {!isAcademy && <Process steps={service.process} image={PROCESS_IMAGE[slug]} />}

      {slug === 'custom-tailoring' && (
        <PackageList
          packages={service.packages.map(({ name, price, features }, i) => ({ name, price, features, highlight: i === 2 ? 'Priority timeline' : undefined }))}
          lines={['Packages', <em key="p">and pricing</em>]}
          text="Every piece is quoted for you. These are starting points."
        />
      )}

      <Faq items={service.faqs} />

      {isAcademy ? (
        <section id="register" className="bg-ink text-ivory">
          <div className="gutter section grid lg:grid-cols-12 gap-x-10 gap-y-12">
            <div className="lg:col-span-5">
              <Lines lines={['Register', <em key="n">your place</em>]} />
              <p className="lead mt-6 max-w-[38ch] text-ivory/80" data-reveal="up">Fill in the form and it opens as a WhatsApp message to our admissions team, ready to send.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7" data-reveal="up"><AcademyForm /></div>
          </div>
        </section>
      ) : (
        <CtaBand
          lines={['Book your private', <em key="c">consultation</em>]}
          text="Tell us about your day, your style and your budget. We will help you find the piece that feels like you."
          image={CTA_IMAGE[service.slug]}
          imgClassName="object-[50%_25%]"
        />
      )}
    </Page>
  );
}
