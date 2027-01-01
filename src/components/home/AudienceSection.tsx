'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Carousel from '@/components/ui/Carousel';
import Lines from '@/components/ui/Lines';
import { AUDIENCE_LIST } from '@/lib/homeData';

export default function AudienceSection() {
  const [active, setActive] = useState(0);
  const heading = <Lines lines={['Made for', <em key="o">every occasion</em>]} />;

  return (
    <section className="pb-[clamp(4.5rem,10vw,10rem)]">
      {/* Desktop: hovering a name changes the photograph */}
      <div className="hidden lg:grid gutter grid-cols-12 gap-x-10">
        <div className="col-span-5">
          <div className="photo sticky top-24 h-[calc(100svh-8rem)] max-h-[56rem]" data-reveal="photo">
            <div className="photo-clip">
              <div className="photo-in">
                {AUDIENCE_LIST.map((item, i) => (
                  <Image
                    key={item.id}
                    src={item.imageSrc}
                    alt={i === active ? item.title : ''}
                    fill
                    sizes="42vw"
                    className="object-cover object-top !transition-[clip-path,scale] !duration-[1.1s] !ease-drape"
                    style={{
                      zIndex: i === active ? 2 : 1,
                      clipPath: i === active ? 'inset(0)' : 'inset(100% 0 0 0)',
                      scale: i === active ? 1 : 1.15,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-6 col-start-7 self-center py-10">
          {heading}
          <ul className="mt-14 border-t border-ink/15">
            {AUDIENCE_LIST.map((item, i) => (
              <li key={item.id} className="border-b border-ink/15">
                <Link
                  href={item.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group block py-6"
                >
                  <span className={`display-3 flex items-center justify-between gap-6 transition-[translate,color] duration-700 ease-couture ${i === active ? 'translate-x-4 text-ink' : 'text-ink/55'}`}>
                    {item.title}
                    <ArrowRight className={`w-5 h-5 shrink-0 mr-4 transition-[opacity,translate] duration-700 ease-couture ${i === active ? 'opacity-100' : 'opacity-0 -translate-x-4'}`} aria-hidden="true" />
                  </span>
                  <span className={`grid transition-[grid-template-rows,opacity] duration-700 ease-couture ${i === active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <span className="overflow-hidden">
                      <span className="block pt-3 pl-4 max-w-[46ch] text-ink/75">{item.description}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Phones and tablets */}
      <Carousel label="Who we dress" heading={heading} className="lg:hidden">
        {AUDIENCE_LIST.map((item) => (
          <Link key={item.id} href={item.href} className="group shrink-0 snap-start w-[76vw] max-w-[22rem]">
            <span className="relative block aspect-[4/5] overflow-hidden bg-shell">
              <Image src={item.imageSrc} alt="" fill sizes="(max-width: 480px) 76vw, 352px" className="object-cover object-top" />
            </span>
            <h3 className="display-3 mt-5">{item.title}</h3>
            <p className="mt-2 text-ink/75">{item.description}</p>
          </Link>
        ))}
      </Carousel>
    </section>
  );
}
