import type { Product } from '@/lib/storeData';
import Carousel from '@/components/ui/Carousel';
import Lines from '@/components/ui/Lines';
import { ProductCard } from './ProductCard';

export function RelatedProducts({ products, lines = ['You may', <em key="l">also like</em>] }: { products: Product[]; lines?: React.ReactNode[] }) {
  return (
    <section className="section border-t border-ink/10">
      <Carousel label="More from the store" heading={<Lines lines={lines} />}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} className="shrink-0 snap-start w-[64vw] max-w-[19rem] sm:w-[19rem] lg:w-[23vw] lg:max-w-[25rem]" sizes="(max-width: 640px) 45vw, 400px" />
        ))}
      </Carousel>
    </section>
  );
}
