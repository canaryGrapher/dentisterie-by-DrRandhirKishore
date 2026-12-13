import PageShell from '@/components/page/PageShell';
import PageHero from '@/components/page/PageHero';
import { FaqList } from '@/components/page/FaqSection';
import FlagshipLinks from '@/components/page/FlagshipLinks';
import VisitAndBook from '@/components/page/VisitAndBook';
import JsonLd from '@/components/seo/JsonLd';
import { ALL_FAQS, FAQ_GROUPS } from '@/data/faqs';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';
import { faqSchema } from '@/lib/seo/schema';

export const metadata = buildMetadata(PAGES.faq);

export default function FaqPage() {
  const page = PAGES.faq;
  return (
    <PageShell>
      <JsonLd data={faqSchema(ALL_FAQS)} />
      <PageHero
        h1={page.h1}
        subheading={page.subheading}
        crumbs={[{ name: 'Home', path: '/' }, { name: page.name, path: page.path }]}
      />
      <nav aria-label="Question groups" className="bg-white border-b border-brand-stone/30">
        <ul className="max-w-4xl mx-auto px-6 py-6 flex flex-wrap gap-3">
          {FAQ_GROUPS.map((group) => (
            <li key={group.id}>
              <a href={`#${group.id}`} className="inline-block px-4 py-2 rounded-full border border-brand-stone text-sm hover:border-brand-purple hover:text-brand-purple">
                {group.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {FAQ_GROUPS.map((group) => (
        <section key={group.id} id={group.id} className="py-14 bg-white scroll-mt-32">
          <div className="max-w-4xl mx-auto px-6 space-y-6">
            <h2 className="text-3xl font-serif-elegant italic text-brand-dark">{group.title}</h2>
            <FaqList faqs={group.faqs} showLinks />
          </div>
        </section>
      ))}
      <FlagshipLinks />
      <VisitAndBook />
    </PageShell>
  );
}
