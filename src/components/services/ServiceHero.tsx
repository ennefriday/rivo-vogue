import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Lines from '@/components/ui/Lines';
import Morph from '@/components/ui/Morph';
import type { Service } from '@/lib/servicesData';

/** Name and invitation on one side, a full-height photograph on the other. */
export default function ServiceHero({ service, children }: { service: Service; children?: ReactNode }) {
  const words = service.title.split(' ');
  const middle = Math.ceil(words.length / 2);

  return (
    <header className="grid lg:grid-cols-2 lg:h-[100svh] lg:min-h-[40rem]">
      <div className="order-2 lg:order-1 gutter flex flex-col justify-end pt-10 lg:pt-36 pb-12 lg:pb-16">
        <Lines
          as="h1"
          onLoad
          lines={[words.slice(0, middle).join(' '), <em key="e">{words.slice(middle).join(' ')}</em>].slice(0, words.length > 1 ? 2 : 1)}
          className="font-serif font-[320] text-[clamp(2.75rem,5.9vw,6.25rem)] leading-[0.98] tracking-[-0.035em]"
        />
        <p className="enter-fade lead mt-6 max-w-[38ch] text-ink/75" style={{ '--i': 1 } as CSSProperties}>{service.shortDescription}</p>
        <div className="enter-fade mt-8 flex flex-wrap gap-3" style={{ '--i': 2 } as CSSProperties}>
          {children}
        </div>
      </div>
      <Morph name={`service-${service.slug}`}>
        <div className="order-1 lg:order-2 relative h-[64svh] lg:h-auto overflow-hidden bg-shell">
          <div className="enter-zoom absolute inset-0">
            <Image src={service.coverImage} alt={service.title} fill preload sizes="(max-width: 1023px) 75vw, 50vw" className="object-cover object-[50%_20%]" />
          </div>
        </div>
      </Morph>
    </header>
  );
}
