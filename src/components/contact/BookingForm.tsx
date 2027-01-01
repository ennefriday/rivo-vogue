'use client';

import type { FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { servicesList } from '@/lib/servicesData';
import { whatsappUrl } from '@/lib/site';

export default function BookingForm() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `*New Booking Inquiry*
------------------------
*Name:* ${data.get('name')}
*Phone:* ${data.get('phone')}
*Email:* ${data.get('email') || 'N/A'}
*Service Interest:* ${data.get('serviceInterest')}
*Preferred Date:* ${data.get('date') || 'Flexible'}
*Message:* ${data.get('message')}`;
    window.open(whatsappUrl(text), '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
      <label className="field sm:col-span-2"><span>Full name</span><input name="name" required autoComplete="name" /></label>
      <label className="field"><span>Phone number</span><input name="phone" type="tel" required autoComplete="tel" /></label>
      <label className="field"><span>Email address (optional)</span><input name="email" type="email" autoComplete="email" /></label>
      <label className="field">
        <span>What can we help with?</span>
        <select name="serviceInterest" required defaultValue="">
          <option value="" disabled>Choose a service</option>
          {servicesList.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Store Purchase</option>
          <option value="Other">Something else</option>
        </select>
      </label>
      <label className="field"><span>Preferred date (optional)</span><input name="date" type="date" /></label>
      <label className="field sm:col-span-2">
        <span>Your message</span>
        <textarea name="message" required rows={4} placeholder="Tell us about your event, your style and anything we should know" className="resize-none" />
      </label>
      <button type="submit" className="btn btn-ink sm:col-span-2 mt-3">Send on WhatsApp <ArrowRight aria-hidden="true" /></button>
    </form>
  );
}
