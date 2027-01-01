import type { Faq as FaqItem } from '@/lib/servicesData';
import Lines from './Lines';

export default function Faq({ items, lines = ['Questions,', 'answered'] }: { items: FaqItem[]; lines?: string[] }) {
  return (
    <section className="gutter section grid lg:grid-cols-12 gap-x-10 gap-y-8">
      <Lines lines={lines} className="display-2 lg:col-span-5 lg:sticky lg:top-32 self-start" />
      <div className="lg:col-span-7 border-t border-ink/20" data-reveal="up">
        {items.map((item, i) => (
          <details key={item.question} name="faq" className="faq" open={i === 0}>
            <summary>
              <h3 className="title">{item.question}</h3>
              <span className="cross" aria-hidden="true" />
            </summary>
            <p className="pb-7 pr-10 max-w-[62ch] text-ink/75">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
