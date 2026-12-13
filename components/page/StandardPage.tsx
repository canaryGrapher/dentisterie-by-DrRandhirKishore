import PageShell from './PageShell';
import PageHero from './PageHero';
import ContentSections from './ContentSections';
import FaqSection from './FaqSection';
import FlagshipLinks from './FlagshipLinks';
import RelatedLinks from './RelatedLinks';
import VisitAndBook from './VisitAndBook';
import JsonLd from '@/components/seo/JsonLd';
import { PageContent } from '@/data/content/types';
import { getFaqsForPage } from '@/data/faqs';
import { PAGES, PageKey } from '@/data/seo';
import { Crumb } from '@/lib/seo/schema';

interface StandardPageProps {
  pageKey: PageKey;
  content: PageContent;
  /** Breadcrumbs between Home and this page, for example the Services level */
  parentCrumbs?: Crumb[];
  callFirst?: boolean;
  schema?: object[];
  /** Extra content rendered after the copy sections */
  children?: React.ReactNode;
}

/** Template for content pages: hero, copy, FAQs, flagship links, related links, visit and book. */
export default function StandardPage({ pageKey, content, parentCrumbs = [], callFirst, schema, children }: StandardPageProps) {
  const page = PAGES[pageKey];
  const crumbs: Crumb[] = [{ name: 'Home', path: '/' }, ...parentCrumbs, { name: page.name, path: page.path }];

  return (
    <PageShell>
      {schema && <JsonLd data={schema} />}
      <PageHero h1={page.h1} subheading={page.subheading} intro={content.intro} crumbs={crumbs} callFirst={callFirst} />
      <ContentSections sections={content.sections} />
      {children}
      <FaqSection faqs={getFaqsForPage(page.path)} />
      <FlagshipLinks exclude={pageKey} />
      <RelatedLinks links={content.related ?? []} />
      <VisitAndBook callFirst={callFirst} />
    </PageShell>
  );
}
