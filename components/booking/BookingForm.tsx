'use client';

import { useState } from 'react';
import BookingSuccess from './BookingSuccess';
import { CLINIC_INFO } from '@/data/clinic';
import { submitBooking } from '@/lib/booking/submit';
import { BookingRequest } from '@/lib/booking/types';

const TREATMENTS = [
  'Smile Design', 'Full Mouth Rehabilitation', 'Dental Implants', 'Root Canal Treatment',
  'Invisalign and Aligners', 'Teeth Whitening', 'CAD-CAM Crowns', 'Check-up or other',
];

const EMPTY: BookingRequest = { fullName: '', phone: '', email: '', date: '', timeSlot: '', treatment: '', message: '' };
const INPUT = 'w-full bg-brand-cream border-none rounded-xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-brand-purple/20';
const LABEL = 'text-[9px] uppercase tracking-[0.2em] font-bold text-gray-500 block mb-2';

export default function BookingForm() {
  const { form } = CLINIC_INFO.contactSection;
  const [values, setValues] = useState<BookingRequest>(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'email' | 'whatsapp'>('idle');
  const [error, setError] = useState('');

  const set = (key: keyof BookingRequest) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (new FormData(e.currentTarget).get('botcheck')) return;
    setStatus('sending');
    setError('');
    const result = await submitBooking(values);
    if (result.ok) {
      setStatus(result.via);
      setValues(EMPTY);
    } else {
      setStatus('idle');
      setError(result.error);
    }
  }

  if (status === 'email' || status === 'whatsapp') {
    return <BookingSuccess via={status} onReset={() => setStatus('idle')} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-label="Book a consultation">
      <div>
        <h3 className="text-2xl font-bold text-brand-dark">{form.title}</h3>
        <p className="text-sm text-gray-500">{form.subtitle}</p>
      </div>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className={LABEL}>{form.fields.fullName.label}</span>
          <input required autoComplete="name" className={INPUT} value={values.fullName} onChange={set('fullName')} placeholder="Your name" /></label>
        <label><span className={LABEL}>{form.fields.phone.label}</span>
          <input required type="tel" autoComplete="tel" className={INPUT} value={values.phone} onChange={set('phone')} placeholder={form.fields.phone.placeholder} /></label>
        <label><span className={LABEL}>{form.fields.email.label}</span>
          <input type="email" autoComplete="email" className={INPUT} value={values.email} onChange={set('email')} placeholder="you@example.com" /></label>
        <label><span className={LABEL}>Treatment</span>
          <select className={INPUT} value={values.treatment} onChange={set('treatment')}>
            <option value="">Select a treatment</option>
            {TREATMENTS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select></label>
        <label><span className={LABEL}>{form.fields.date.label}</span>
          <input type="date" className={INPUT} value={values.date} onChange={set('date')} /></label>
        <label><span className={LABEL}>{form.fields.timeSlot.label}</span>
          <select className={INPUT} value={values.timeSlot} onChange={set('timeSlot')}>
            <option value="">{form.fields.timeSlot.defaultOption}</option>
            {form.fields.timeSlot.options.map((o) => <option key={o.value} value={o.label}>{o.label}</option>)}
          </select></label>
      </div>
      <label className="block"><span className={LABEL}>Anything we should know? (optional)</span>
        <textarea rows={3} className={`${INPUT} h-auto`} value={values.message} onChange={set('message')} /></label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-brand-dark text-white py-5 rounded-full text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-brand-purple transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : form.button.text}
      </button>
      <p className="text-[10px] text-center uppercase tracking-[0.2em] text-gray-400">{form.privacy.text}</p>
    </form>
  );
}
