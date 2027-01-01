'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Carousel from '@/components/ui/Carousel';
import Lines from '@/components/ui/Lines';
import Morph from '@/components/ui/Morph';
import { servicesList } from '@/lib/servicesData';

/** Services hang side by side like garments on a rail. The one you point at opens out. */
export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const lines = ['Everything you need', <>to dress <em key="b">beautifully</em></>];

  return (
    <section id="services-overview" className="bg-ink text-ivory section">
      <div className="hidden lg:block gutter">
        <div className="flex items-end justify-between gap-10">
          <Lines lines={lines} />
          <Link href="/services" className="link mb-3 shrink-0" data-reveal="up">
            View all services <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-16">
          <span className="block h-[3px] rounded-full bg-gold" data-reveal="stitch" aria-hidden="true" />
          <ul className="flex gap-3 h-[74svh] min-h-[32rem] max-h-[50rem]">
            {servicesList.map((service, i) => {
              const isActive = i === active;
              return (
                <li
                  key={service.slug}
                  className="relative min-w-0 basis-0 transition-[flex-grow] duration-[1.1s] ease-couture"
                  style={{ flexGrow: isActive ? 5.4 : 1 }}
                >
                  <span className="absolute -top-0.5 left-1/2 h-6 w-px bg-gold" aria-hidden="true" />
                  <Link
                    href={`/services/${service.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group absolute inset-0 top-6 overflow-hidden bg-ivory/5 focus-visible:-outline-offset-4"
                  >
                    <Morph name={`service-${service.slug}`}>
                      <span className="absolute inset-0">
                        <Image
                          src={service.coverImage}
                          alt=""
                          fill
                          sizes="48vw"
                          className={`object-cover object-[50%_22%] transition-[scale,filter] duration-[1.4s] ease-couture ${isActive ? '' : 'scale-110 brightness-[0.62]'}`}
                        />
                      </span>
                    </Morph>
                    <span className={`absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 via-50% to-transparent transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-60'}`} />
                    <span
                      className={`absolute bottom-7 left-1/2 -translate-x-1/2 title whitespace-nowrap transition-opacity duration-500 [writing-mode:vertical-rl] rotate-180 ${isActive ? 'opacity-0' : 'opacity-100 delay-300'}`}
                      aria-hidden={isActive}
                    >
                      {service.title}
                    </span>
                    <span
                      className={`absolute bottom-0 left-0 w-[34rem] max-w-[46vw] p-9 transition-[opacity,translate] duration-700 ease-couture ${isActive ? 'opacity-100 delay-300' : 'opacity-0 translate-y-5'}`}
                      aria-hidden={!isActive}
                    >
                      <span className="block font-serif font-[330] text-[clamp(2rem,3vw,3rem)] leading-[1.05] tracking-[-0.025em]">{service.title}</span>
                      <span className="block mt-3 max-w-[38ch] text-ivory/85">{service.shortDescription}</span>
                      <span className="link mt-5">Explore <ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="lg:hidden">
        <Carousel label="Services" heading={<Lines lines={lines} />}>
          {servicesList.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="relative shrink-0 snap-start w-[78vw] max-w-[23rem] aspect-[3/4.3] overflow-hidden bg-ivory/5">
              <Image src={service.coverImage} alt="" fill sizes="(max-width: 480px) 78vw, 368px" className="object-cover object-[50%_22%]" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/25 via-50% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-6">
                <span className="block display-3">{service.title}</span>
                <span className="block mt-2 text-ivory/85">{service.shortDescription}</span>
              </span>
            </Link>
          ))}
        </Carousel>
        <div className="gutter mt-10"><Link href="/services" className="btn btn-line-light w-full">View all services</Link></div>
      </div>
    </section>
  );
}
