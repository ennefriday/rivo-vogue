import type { CSSProperties } from 'react';
import Lines from '@/components/ui/Lines';
import { whatsappUrl } from '@/lib/site';

export interface PackageItem {
  name: string;
  price: string;
  features: string[];
  highlight?: string;
}

/** Packages side by side on desktop, swipeable on phones. */
export default function PackageList({ packages, lines, text }: { packages: PackageItem[]; lines: React.ReactNode[]; text?: string }) {
  return (
    <section id="packages" className="section">
      <div className="gutter grid lg:grid-cols-12 gap-x-10 gap-y-5 items-end mb-12 sm:mb-16">
        <Lines lines={lines} className="display-2 lg:col-span-8" />
        {text && <p className="lead lg:col-span-4 max-w-[38ch] text-ink/75" data-reveal="up">{text}</p>}
      </div>
      <ul
        className="flex xl:grid gap-4 xl:gap-0 overflow-x-auto snap-x snap-mandatory no-scrollbar px-[var(--gutter)] scroll-px-[var(--gutter)] xl:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
        style={{ '--n': packages.length } as CSSProperties}
      >
        {packages.map((pkg, i) => (
          <li
            key={pkg.name}
            data-reveal="up"
            style={{ '--i': i } as CSSProperties}
            className={`relative shrink-0 snap-start w-[78vw] max-w-[20rem] xl:w-auto xl:max-w-none flex flex-col p-7 border xl:-ml-px ${
              pkg.highlight ? 'bg-ink text-ivory border-ink xl:-my-5 xl:py-12' : 'border-ink/15'
            }`}
          >
            <h3 className="title">{pkg.name}</h3>
            <p className="mt-3 font-serif font-[320] text-[clamp(2rem,2.6vw,2.75rem)] leading-none tracking-[-0.03em]">{pkg.price}</p>
            <p className={`mt-3 min-h-6 text-[0.9375rem] ${pkg.highlight ? 'text-gold' : ''}`}>{pkg.highlight}</p>
            <ul className="mt-4 mb-9 space-y-2">
              {pkg.features.map((feature) => (
                <li key={feature} className={`pl-5 relative before:absolute before:left-0 before:top-[0.72em] before:w-2.5 before:h-[1.5px] before:bg-gold ${pkg.highlight ? 'text-ivory/85' : 'text-ink/80'}`}>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl(`Hello Rivo Vogue, I am interested in booking the ${pkg.name} (${pkg.price}). Please let me know how to proceed.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Book the ${pkg.name}`}
              className={`btn mt-auto !px-4 ${pkg.highlight ? 'btn-light' : 'btn-line'}`}
            >
              Book this package
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
