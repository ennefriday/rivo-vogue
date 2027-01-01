import type { ReactNode } from 'react';
import type { ProcessStep } from '@/lib/servicesData';
import Lines from './Lines';
import Photo from './Photo';

/** Steps hung along a gold thread that is sewn downwards as you scroll. */
export default function Process({
  steps, image, lines = ['How we bring', <>your vision <em key="l">to life</em></>], intro,
}: { steps: ProcessStep[]; image?: string; lines?: ReactNode[]; intro?: string }) {
  return (
    <section className="bg-shell">
      <div className="gutter section grid lg:grid-cols-12 gap-x-10 gap-y-12">
        <div className="lg:col-span-6 lg:sticky lg:top-32 self-start">
          <Lines lines={lines} />
          {intro && <p className="lead mt-6 max-w-[40ch] text-ink/75" data-reveal="up">{intro}</p>}
          {image && <Photo src={image} alt="" sizes="45vw" className="!hidden lg:!block mt-10 w-[82%] aspect-[4/3] max-h-[52svh]" />}
        </div>
        <div className="relative lg:col-span-5 lg:col-start-8 pl-10 sm:pl-14">
          <span
            className="thread-v absolute left-0 top-2 bottom-2 w-[1.5px]"
            style={{ background: 'var(--stitch-v)' }}
            aria-hidden="true"
          />
          <ol className="space-y-10 sm:space-y-14">
            {steps.map((step) => (
              <li key={step.step} className="relative" data-reveal="up">
                <span
                  className="absolute -left-10 sm:-left-14 top-2 -translate-x-1/2 w-3 h-3 rotate-45 border-[1.5px] border-gold bg-shell"
                  aria-hidden="true"
                />
                <h3 className="display-3">{step.title}</h3>
                <p className="mt-2 max-w-[46ch] text-ink/75">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
