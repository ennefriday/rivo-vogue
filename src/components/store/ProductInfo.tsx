import type { Product } from '@/lib/storeData';
import { PHONE_HREF, whatsappUrl } from '@/lib/site';
import { MessageCircle, ShieldCheck, Truck, Phone } from 'lucide-react';

export function ProductInfo({ product }: { product: Product }) {
  const message = `Hello Rivo Vogue, I am interested in ordering the ${product.name} (${product.price}). Can we discuss the details?`;
  const whatsappLink = whatsappUrl(message);

  return (
    <div
      className="flex flex-col h-full"
    >
      {/* Category & Name */}
      <div className="mb-6 pb-6 border-b border-brand-ivory/10">
        <span className="text-xs font-sans tracking-[0.2em] uppercase text-brand-gold mb-2 block">
          {product.category}
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-light text-brand-ivory leading-[1.1] mb-3">
          {product.name}
        </h1>
        <p className="font-sans text-2xl !text-2xl font-light text-brand-ivory">
          {product.price}
          {product.originalPrice && (
            <s className="ml-3 text-base text-brand-ivory/70">{product.originalPrice}</s>
          )}
        </p>
      </div>

      {/* Description */}
      <div className="mb-8">
        <h2 className="font-serif !text-lg text-brand-gold mb-2">About This Product</h2>
        <p className="font-sans text-brand-ivory/70 font-light leading-relaxed text-sm">
          {product.fullDescription}
        </p>
      </div>

      {/* Specifications */}
      <div className="mb-8">
        <h2 className="font-serif !text-lg text-brand-gold mb-3">Specifications</h2>
        <dl className="grid grid-cols-1 gap-y-2 text-sm font-light">
          {product.details.map((detail, idx) => (
            <div key={idx} className="flex justify-between py-2 border-b border-brand-ivory/5">
              <dt className="text-brand-ivory/70">{detail.label}</dt>
              <dd className="text-brand-ivory text-right max-w-[60%]">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* CTA & Reassurance */}
      <div className="mt-auto space-y-5">
        {/* Primary CTA — WhatsApp */}
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-full flex items-center justify-center gap-3 py-4 bg-brand-gold text-brand-charcoal overflow-hidden rounded-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(184,146,90,0.3)]"
        >
          <span className="absolute inset-0 w-full h-full bg-brand-ivory transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0" />
          <MessageCircle className="w-4 h-4 relative z-10" />
          <span className="relative z-10 font-sans text-xs tracking-[0.2em] uppercase font-bold">
            Order via WhatsApp
          </span>
        </a>

        {/* Secondary CTA — call */}
        <a
          href={PHONE_HREF}
          className="w-full flex items-center justify-center gap-2 py-3.5 border border-brand-ivory/15 rounded-md text-brand-ivory/70 hover:text-brand-ivory hover:border-brand-ivory/30 transition-all duration-200"
        >
          <Phone className="w-3.5 h-3.5" />
          <span className="font-sans text-xs tracking-[0.2em] uppercase font-medium">Call to Order</span>
        </a>

        {/* Trust badges */}
        <div className="grid grid-cols-2 gap-3 pt-5 border-t border-brand-ivory/10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold/80" />
            <span className="text-xs text-brand-ivory/65 font-light">Authentic Luxury</span>
          </div>
          <div className="flex items-center gap-2">
            <Truck className="w-3.5 h-3.5 text-brand-gold/80" />
            <span className="text-xs text-brand-ivory/65 font-light">Delta State Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}
