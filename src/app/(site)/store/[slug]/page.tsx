import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { storeProducts, getProductBySlug } from '@/lib/storeData';
import { ProductGallery } from '@/components/store/ProductGallery';
import { ProductOrderBar } from '@/components/store/ProductOrderBar';
import { RelatedProducts } from '@/components/store/RelatedProducts';
import Lines from '@/components/ui/Lines';
import Page from '@/components/ui/Page';
import { PHONE_HREF, whatsappUrl } from '@/lib/site';

export async function generateStaticParams() {
  return storeProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  
  if (!product) {
    return { title: 'Product Not Found | Rivo Vogue' };
  }

  return {
    title: `${product.name} | Rivo Vogue Store`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Get related products (same category first)
  const others = storeProducts.filter((p) => p.id !== product.id);
  const relatedProducts = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category && p.category !== 'Perfumes'),
  ]
    .slice(0, 8);

  const orderUrl = whatsappUrl(`Hello Rivo Vogue, I am interested in ordering the ${product.name} (${product.price}). Can we discuss the details?`);

  return (
    <Page>
      <div className="gutter pt-28 sm:pt-32 pb-[clamp(4rem,8vw,8rem)]">
        <nav aria-label="Breadcrumb" className="enter-fade flex items-center gap-2.5 mb-5 text-[0.9375rem] text-ink/75">
          <Link href="/store" className="link link-bare !font-normal">Store</Link>
          <span aria-hidden="true">/</span>
          <span className="truncate">{product.category}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-x-12 gap-y-8">
          <div className="lg:col-span-7">
            <ProductGallery images={product.galleryImages} productName={product.name} slug={product.slug} />
          </div>

          <div className="lg:col-span-5 xl:col-span-4 xl:col-start-9 lg:sticky lg:top-32 self-start">
            <Lines as="h1" onLoad lines={[product.name]} className="font-serif font-[330] text-[clamp(2.1rem,3.6vw,3.5rem)] leading-[1.05] tracking-[-0.025em]" />
            <p className="enter-fade mt-4 text-[1.375rem] tabular-nums">
              {product.price}
              {product.originalPrice && <s className="ml-3 text-[1.0625rem] text-ink/65">{product.originalPrice}</s>}
            </p>
            <p className="enter-fade mt-6 text-ink/80">{product.fullDescription}</p>

            <div id="order-button" className="enter-fade mt-8 grid gap-3">
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                Order on WhatsApp <ArrowRight aria-hidden="true" />
              </a>
              <a href={PHONE_HREF} className="btn btn-line">Call to order</a>
            </div>

            <div className="enter-fade mt-9 border-t border-ink/15">
              <details className="faq" open>
                <summary className="!py-5"><h2 className="title">Details</h2><span className="cross" aria-hidden="true" /></summary>
                <dl className="pb-5">
                  {product.details.map((detail) => (
                    <div key={detail.label} className="flex justify-between gap-6 py-1.5">
                      <dt className="text-ink/75">{detail.label}</dt>
                      <dd className="text-right">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              <details className="faq">
                <summary className="!py-5"><h2 className="title">Ordering and delivery</h2><span className="cross" aria-hidden="true" /></summary>
                <p className="pb-6 text-ink/75">
                  Send us a message and we will confirm availability, take your details and arrange payment. We deliver anywhere in Delta State, or you can collect from our fashion house in Ughelli.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && <RelatedProducts products={relatedProducts} />}
      <ProductOrderBar product={product} />
    </Page>
  );
}
