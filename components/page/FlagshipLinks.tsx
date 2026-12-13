import Link from 'next/link';
import { FLAGSHIP_KEYS, PAGES, PageKey } from '@/data/seo';

interface FlagshipLinksProps {
  /** Hide the card for the page the visitor is already on */
  exclude?: PageKey;
  heading?: string;
}

/** Every page links to the three flagship pages (site structure rule). */
export default function FlagshipLinks({ exclude, heading = 'Our flagship treatments' }: FlagshipLinksProps) {
  const keys = FLAGSHIP_KEYS.filter((key) => key !== exclude);
  return (
    <section className="py-16 md:py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        <h2 className="text-3xl md:text-4xl font-serif-elegant italic text-brand-dark">{heading}</h2>
        <div className={`grid gap-6 ${keys.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {keys.map((key) => {
            const page = PAGES[key];
            return (
              <Link
                key={key}
                href={page.path}
                className="group bg-white rounded-[32px] p-8 border border-brand-stone/40 hover:bg-brand-purple transition-colors"
              >
                <h3 className="text-2xl font-bold text-brand-dark group-hover:text-white transition-colors">{page.name}</h3>
                <p className="mt-3 text-gray-600 group-hover:text-white/80 transition-colors">{page.subheading}</p>
                <span className="mt-6 inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-brand-purple group-hover:text-brand-gold">
                  Explore
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
