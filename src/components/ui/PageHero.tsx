import type { ReactNode } from 'react';
import Lines from './Lines';
import Photo from './Photo';

interface PageHeroProps {
  lines: ReactNode[];
  text: string;
  image?: string;
  imageAlt?: string;
}

/** Headline on ivory with a wide photograph beneath. */
export default function PageHero({ lines, text, image, imageAlt = '' }: PageHeroProps) {
  return (
    <header className="pt-32 sm:pt-44">
      <div className="gutter grid lg:grid-cols-12 gap-x-10 gap-y-6 items-end">
        <Lines as="h1" onLoad lines={lines} className="display-1 lg:col-span-8" />
        <p className="enter-fade lead lg:col-span-4 max-w-[42ch] text-ink/75 lg:pb-3">{text}</p>
      </div>
      {image && (
        <div className="gutter mt-10 sm:mt-16">
          <div className="enter-fade" style={{ animationDuration: '1.4s' }}>
            <Photo src={image} alt={imageAlt} sizes="(max-width: 767px) 120vw, 100vw" preload reveal={false} parallax className="aspect-[4/5] sm:aspect-[21/10]" />
          </div>
        </div>
      )}
    </header>
  );
}
