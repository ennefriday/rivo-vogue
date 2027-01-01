import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/storeData';
import Carousel from '@/components/ui/Carousel';
import Lines from '@/components/ui/Lines';
import { ProductCard } from '@/components/store/ProductCard';

export default function StoreTeaserSection({ products }: { products: Product[] }) {
  return (
    <section id="store-teaser" className="section">
      <Carousel label="From the store" heading={<Lines lines={['Perfect accessories', <em key="o">for every occasion</em>]} />}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} className="shrink-0 snap-start w-[64vw] max-w-[19rem] sm:w-[19rem] lg:w-[23vw] lg:max-w-[25rem]" sizes="(max-width: 640px) 45vw, 400px" />
        ))}
        <Link href="/store" className="group shrink-0 snap-start w-[64vw] max-w-[19rem] lg:w-[23vw] lg:max-w-[25rem] aspect-[3/4] bg-blush flex flex-col justify-between p-7">
          <ArrowRight className="w-7 h-7 transition-transform duration-700 ease-couture group-hover:translate-x-2" aria-hidden="true" />
          <span className="display-3">See everything in the store</span>
        </Link>
      </Carousel>
    </section>
  );
}
