import Link from 'next/link';
import CtaButtons from './CtaButtons';
import { CLINIC_INFO } from '@/data/clinic';
import { PHONE_HREF } from '@/lib/site';

interface VisitAndBookProps {
  heading?: string;
  callFirst?: boolean;
}

/** Closing block on every inner page: address, hours, phone and booking buttons. */
export default function VisitAndBook({ heading = 'Visit and book', callFirst }: VisitAndBookProps) {
  const { location, hours, contact } = CLINIC_INFO;
  return (
    <section className="py-16 md:py-24 bg-brand-dark text-white">
      <div className="max-w-5xl mx-auto px-6 space-y-10">
        <h2 className="text-3xl md:text-5xl font-serif-elegant italic">{heading}</h2>
        <div className="grid gap-8 md:grid-cols-3 text-white/80">
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold mb-2">Address</h3>
            <p>{location.fullAddress}</p>
            <Link href={location.mapUrl} target="_blank" rel="noopener noreferrer" className="underline text-sm mt-2 inline-block">
              Open in Google Maps
            </Link>
          </div>
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold mb-2">Hours</h3>
            <p>{hours.full}</p>
          </div>
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold mb-2">Phone</h3>
            <Link href={PHONE_HREF} className="text-xl font-bold">{contact.phone}</Link>
          </div>
        </div>
        <CtaButtons callFirst={callFirst} tone="dark" />
      </div>
    </section>
  );
}
