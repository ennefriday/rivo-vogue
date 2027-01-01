'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import Carousel from '@/components/ui/Carousel';
import Lines from '@/components/ui/Lines';
import { whatsappUrl } from '@/lib/site';

interface Gown {
  id: string;
  name: string;
  src: string;
  buyPrice: string;
  rentPrice: string;
  category: string;
}

// Sample photos and prices: replace with the real gowns.
const SAMPLE_PHOTOS = [
  '/gowns/regular_gown_1_1788344839009.jpg',
  '/gowns/regular_gown_2_1788344850882.jpg',
  '/gowns/regular_gown_3_1788344862014.jpg',
  '/gowns/regular_gown_4_1788344874282.jpg',
  '/gowns/regular_gown_5_1788344885231.jpg',
  '/gowns/regular_gown_6_1788344913423.jpg',
];

const naira = (value: number) => `₦${value.toLocaleString('en-NG')}`;

function sampleGowns(category: string, buy: number, rent: number, offset: number): Gown[] {
  return SAMPLE_PHOTOS.map((_, i) => ({
    id: `${category}-${i + 1}`,
    name: `The ${category} Silhouette ${i + 1}`,
    src: SAMPLE_PHOTOS[(i + offset) % SAMPLE_PHOTOS.length],
    buyPrice: naira(buy + i * 15000),
    rentPrice: naira(rent + i * 5000),
    category,
  }));
}

const COLLECTIONS = [
  { title: 'Regular', description: 'Classic, elegant and timeless designs for your special day.', gowns: sampleGowns('Classic', 350000, 150000, 0) },
  { title: 'Luxury', description: 'Premium fabrics, intricate detailing and breathtaking silhouettes.', gowns: sampleGowns('Luxury', 850000, 300000, 2) },
  { title: 'Exquisite', description: 'The pinnacle of couture bridal fashion.', gowns: sampleGowns('Exquisite', 1500000, 500000, 4) },
];

export default function GownCollections() {
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState<Gown | null>(null);
  const collection = COLLECTIONS[tab];

  return (
    <section id="collections" className="section">
      <div className="gutter mb-10 sm:mb-14">
        <Lines lines={['The bridal', <em key="c">collections</em>]} />
        <div role="group" aria-label="Collection" className="mt-8 flex gap-8">
          {COLLECTIONS.map((c, i) => (
            <button
              type="button"
              key={c.title}
              aria-pressed={i === tab}
              onClick={() => setTab(i)}
              className={`relative min-h-12 font-[550] transition-colors duration-500 ${i === tab ? '' : 'text-ink/65 hover:text-ink'}`}
            >
              {c.title}
              <span className={`stitch absolute inset-x-0 bottom-1 transition-[clip-path] duration-700 ease-couture ${i === tab ? '[clip-path:inset(0)]' : '[clip-path:inset(0_100%_0_0)]'}`} />
            </button>
          ))}
        </div>
      </div>

      <Carousel key={tab} label={`${collection.title} gowns`} heading={<p className="lead max-w-[40ch] text-ink/75">{collection.description}</p>}>
        {collection.gowns.map((gown, i) => (
          <button
            type="button"
            key={gown.id}
            onClick={() => setSelected(gown)}
            className="group shrink-0 snap-start text-left w-[72vw] max-w-[22rem] lg:w-[26vw] lg:max-w-[28rem]"
            data-reveal="up"
            style={{ '--i': i % 4 } as React.CSSProperties}
          >
            <span className="relative block aspect-[3/4] overflow-hidden bg-shell">
              <Image src={gown.src} alt={gown.name} fill sizes="(max-width: 1023px) 72vw, 26vw" className="object-cover transition-[scale] duration-[1.4s] ease-couture group-hover:scale-[1.045]" />
            </span>
            <span className="block title mt-4">{gown.name}</span>
            <span className="block mt-1 text-ink/75">Rent {gown.rentPrice}, buy {gown.buyPrice}</span>
          </button>
        ))}
      </Carousel>

      {selected && <GownDialog gown={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function GownDialog({ gown, onClose }: { gown: Gown; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = '';
    };
  }, []);

  const message = (action: 'buy' | 'rent', price: string) =>
    whatsappUrl(`Hello Rivo Vogue, I would like to ${action} a wedding gown.\n\nGown: ${gown.name}\nCollection: ${gown.category}\nPrice: ${price}\n\nPlease let me know the availability and next steps.`);

  return (
    <dialog
      ref={ref}
      aria-label={gown.name}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fade fixed inset-0 m-0 w-screen h-dvh max-w-none max-h-none bg-ivory text-ink overflow-y-auto"
    >
      <button type="button" onClick={onClose} aria-label="Close" className="icon-btn fixed top-4 right-4 sm:top-6 sm:right-6 z-10 bg-ivory">
        <X className="w-5 h-5" />
      </button>
      <div className="grid md:grid-cols-2 min-h-full">
        <div className="relative h-[58svh] md:h-auto overflow-hidden bg-shell">
          <Image src={gown.src} alt={gown.name} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="gutter py-10 md:py-20 flex flex-col justify-end">
          <p className="text-ink/75">{gown.category} collection</p>
          <h2 className="display-2 mt-3">{gown.name}</h2>
          <dl className="mt-10 border-t border-ink/15">
            {[['Rent for your day', gown.rentPrice], ['Buy to keep', gown.buyPrice]].map(([label, price]) => (
              <div key={label} className="flex justify-between items-baseline gap-6 py-5 border-b border-ink/15">
                <dt className="text-ink/75">{label}</dt>
                <dd className="display-3">{price}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            <a href={message('rent', gown.rentPrice)} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Rent this gown</a>
            <a href={message('buy', gown.buyPrice)} target="_blank" rel="noopener noreferrer" className="btn btn-line">Buy this gown</a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
