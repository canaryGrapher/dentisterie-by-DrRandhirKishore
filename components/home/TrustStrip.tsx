import Link from 'next/link';
import { TRUST_ITEMS } from '@/data/trust';

export default function TrustStrip() {
  return (
    <section aria-label="Why patients trust Dentisterie" className="bg-brand-dark text-white py-12">
      <ul className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {TRUST_ITEMS.map((item) => {
          const body = (
            <>
              <span className="block text-2xl md:text-3xl font-serif-elegant italic text-brand-gold">{item.value}</span>
              <span className="block mt-1 text-[10px] uppercase tracking-[0.25em] text-white/70">{item.label}</span>
            </>
          );
          return (
            <li key={item.value}>
              {item.href ? (
                <Link href={item.href} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">{body}</Link>
              ) : body}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
