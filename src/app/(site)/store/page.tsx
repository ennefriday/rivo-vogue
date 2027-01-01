import type { Metadata } from 'next';
import { MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { ProductGrid } from '@/components/store/ProductGrid';
import Page from '@/components/ui/Page';
import PageHero from '@/components/ui/PageHero';
import { storeProducts } from '@/lib/storeData';

export const metadata: Metadata = {
  title: 'The Rivo Boutique | Luxury Bags, Shoes & Perfumes',
  description:
    'Shop an exclusive collection of designer bags, statement footwear, and niche perfumes to elevate your signature style. Ships state wide. (Anywhere in Delta State.)',
};

const PROMISES = [
  { Icon: Truck, title: 'State wide delivery', text: 'Secure tracked delivery anywhere in Delta State.' },
  { Icon: ShieldCheck, title: 'Authentic luxury', text: 'Premium materials and expert craftsmanship on every piece.' },
  { Icon: MessageCircle, title: 'Easy ordering', text: 'Message us on WhatsApp to place orders and get updates.' },
];

export default function StorePage() {
  return (
    <Page>
      <PageHero lines={['The Rivo', <em key="b">boutique</em>]} text="Dresses, bags, shoes and perfumes, curated for the modern woman. Order any piece over WhatsApp." />
      <div className="h-10 sm:h-16" />
      <ProductGrid initialProducts={storeProducts} />
      <section className="bg-blush">
        <ul className="gutter py-14 sm:py-20 grid md:grid-cols-3 gap-10">
          {PROMISES.map(({ Icon, title, text }, i) => (
            <li key={title} data-reveal="up" style={{ '--i': i } as React.CSSProperties}>
              <Icon className="w-7 h-7" strokeWidth={1.3} aria-hidden="true" />
              <h2 className="title mt-5">{title}</h2>
              <p className="mt-1 max-w-[34ch] text-ink/75">{text}</p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
