import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { Faq } from '@/data/faqs/types';
import { faqSchema } from '@/lib/seo/schema';

interface FaqSectionProps {
  faqs: Faq[];
  heading?: string;
  /** Emit FAQPage schema. Only one FAQPage block per URL. */
  withSchema?: boolean;
  /** Show a "read more" link under each answer */
  showLinks?: boolean;
}

export function FaqList({ faqs, showLinks }: { faqs: Faq[]; showLinks?: boolean }) {
  return (
    <div className="divide-y divide-brand-stone/40 border-y border-brand-stone/40">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-5">
          <summary className="cursor-pointer list-none flex justify-between gap-6 text-lg font-bold text-brand-dark">
            <h3 className="text-lg font-bold">{faq.question}</h3>
            <span className="text-brand-purple group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 text-gray-600 leading-relaxed">{faq.answer}</p>
          {showLinks && (
            <Link href={faq.link} className="mt-2 inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">
              Read more
            </Link>
          )}
        </details>
      ))}
    </div>
  );
}

export default function FaqSection({ faqs, heading = 'Frequently asked questions', withSchema = true, showLinks = false }: FaqSectionProps) {
  if (faqs.length === 0) return null;
  return (
    <section id="faqs" className="py-16 md:py-20 bg-white scroll-mt-32">
      {withSchema && <JsonLd data={faqSchema(faqs)} />}
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        <h2 className="text-3xl md:text-4xl font-serif-elegant italic text-brand-dark">{heading}</h2>
        <FaqList faqs={faqs} showLinks={showLinks} />
        <Link href="/faq" className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">
          See all dental FAQs
        </Link>
      </div>
    </section>
  );
}
