'use client';

import type { FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';

export default function AcademyForm() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = `Hello Rivo Vogue Fashion Academy!\n\nI am interested in registering for an academy course.\n\n*Name:* ${data.get('name')}\n*Email:* ${data.get('email')}\n*Phone:* ${data.get('phone')}\n*Preferred Course:* ${data.get('course')}\n*Experience Level:* ${data.get('experience')}\n\nPlease let me know the next steps for enrollment. Thank you!`;
    window.open(whatsappUrl(message), '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
      <label className="field sm:col-span-2"><span>Full name</span><input name="name" required autoComplete="name" /></label>
      <label className="field"><span>Email address</span><input name="email" type="email" required autoComplete="email" /></label>
      <label className="field"><span>Phone number</span><input name="phone" type="tel" required autoComplete="tel" /></label>
      <label className="field">
        <span>Preferred course</span>
        <select name="course">
          <option>Beginners Course</option>
          <option>Advanced Pattern Drafting</option>
          <option>Fashion Business Masterclass</option>
        </select>
      </label>
      <label className="field">
        <span>Experience so far</span>
        <select name="experience">
          <option value="None">None, absolute beginner</option>
          <option>Basic Sewing</option>
          <option>Intermediate</option>
          <option value="Advanced">Advanced or professional</option>
        </select>
      </label>
      <button type="submit" className="btn btn-light sm:col-span-2 mt-3">Send on WhatsApp <ArrowRight aria-hidden="true" /></button>
    </form>
  );
}
