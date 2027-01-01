import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import BookingForm from '@/components/contact/BookingForm';
import Faq from '@/components/ui/Faq';
import Lines from '@/components/ui/Lines';
import Page from '@/components/ui/Page';
import PageHero from '@/components/ui/PageHero';
import { PHONE_HREF, whatsappUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us | Rivo Vogue',
  description: 'Book a consultation or get in touch with the Rivo Vogue Fashion House in Ughelli, Delta State. We look forward to crafting your perfect look.',
};

const FAQS = [
  {
    question: 'What is your typical response time?',
    answer: 'We aim to respond to all inquiries via WhatsApp and email within 2 to 4 business hours during our standard operating times (Mon-Sat, 9 AM - 6 PM). Requests received on Sundays will be addressed first thing Monday morning.',
  },
  {
    question: 'Do I need to pay a deposit before booking an appointment?',
    answer: 'A consultation fee is required to secure your booking for bespoke and bridal services. This fee is fully deductible from your final garment cost should you choose to proceed with Rivo Vogue.',
  },
  {
    question: 'Do you accept walk-ins?',
    answer: 'To ensure every client receives our undivided attention and a premium experience, we operate strictly by appointment for bridal and bespoke services. However, you may walk in to browse our store for ready-to-wear accessories, bags, and perfumes.',
  },
  {
    question: 'What is your policy on rescheduling an appointment?',
    answer: "We kindly request at least 24 hours' notice if you need to reschedule your fitting or consultation. This allows us to offer the time slot to another client.",
  },
];

const HOURS = [
  ['Monday to Friday', '9am to 6pm'],
  ['Saturday', '10am to 6pm'],
  ['Sunday', 'By appointment'],
];

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15885.79665821606!2d5.991618258952869!3d5.500123411676066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1041bdd28bf428c3%3A0xc3ed1265dc4854e5!2sRIVO%20VOGUE!5e0!3m2!1sen!2sng!4v1788348240412!5m2!1sen!2sng';

export default function ContactPage() {
  return (
    <Page>
      <PageHero
        lines={['Come in,', <em key="l">let’s talk gowns</em>]}
        text="Whether you're beginning your bespoke bridal journey or looking for a styling session, our team is here to help you create your perfect look."
        image="/contact_us.webp"
        imageAlt="A consultation table with swatches and flowers in a bright fitting room"
      />

      <section className="gutter section grid lg:grid-cols-12 gap-x-10 gap-y-16">
        <div id="whatsapp" className="lg:col-span-7 scroll-mt-28">
          <Lines lines={['Book a', <em key="c">consultation</em>]} />
          <p className="lead mt-5 mb-10 max-w-[44ch] text-ink/75" data-reveal="up">
            Fill in the form and it opens as a WhatsApp message to us, ready to send. We typically respond within 2 hours.
          </p>
          <BookingForm />
        </div>

        <div className="lg:col-span-4 lg:col-start-9 space-y-10 lg:pt-4">
          <address className="not-italic space-y-8">
            <div data-reveal="up">
              <h2 className="title">Call or message</h2>
              <a href={PHONE_HREF} className="link mt-1 font-serif !font-[340] text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight">0708 883 5025</a>
              <p className="mt-2">
                <a href={whatsappUrl('Hello Rivo Vogue')} target="_blank" rel="noopener noreferrer" className="link">Open WhatsApp <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
              </p>
            </div>
            <div data-reveal="up">
              <h2 className="title">Email</h2>
              <a href="mailto:concierge@rivovogue.com" className="link mt-1 !font-normal">concierge@rivovogue.com</a>
            </div>
            <div data-reveal="up">
              <h2 className="title">Visit the fashion house</h2>
              <p className="mt-2 text-ink/80">109 Upper Afiesere Rd,<br />Ughelli 333105, Delta</p>
              <a href="https://www.google.com/maps/search/?api=1&query=RIVO%20VOGUE%20Ughelli" target="_blank" rel="noopener noreferrer" className="link mt-1">Get directions <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </address>
          <div data-reveal="up">
            <h2 className="title">Opening hours</h2>
            <dl className="mt-3 border-t border-ink/15">
              {HOURS.map(([day, hours]) => (
                <div key={day} className="flex justify-between gap-6 py-3 border-b border-ink/15">
                  <dt className="text-ink/75">{day}</dt>
                  <dd>{hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="gutter">
        <iframe
          src={MAP_SRC}
          title="Map showing Rivo Vogue in Ughelli"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="block w-full h-[60svh] bg-shell border-0 grayscale-[0.85] sepia-[0.18] transition-[filter] duration-1000 hover:grayscale-0 hover:sepia-0"
        />
      </div>

      <Faq items={FAQS} lines={['Before', 'you visit']} />
    </Page>
  );
}
