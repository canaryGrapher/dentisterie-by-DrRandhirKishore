import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/page/PageShell';
import ContentSections from '@/components/page/ContentSections';
import FaqSection from '@/components/page/FaqSection';
import FlagshipLinks from '@/components/page/FlagshipLinks';
import RelatedLinks from '@/components/page/RelatedLinks';
import VisitAndBook from '@/components/page/VisitAndBook';
import JsonLd from '@/components/seo/JsonLd';
import ServiceHero from '@/components/service/ServiceHero';
import ServiceBenefits from '@/components/service/ServiceBenefits';
import ServiceProcess from '@/components/service/ServiceProcess';
import { SERVICE_CONTENT } from '@/data/content/services';
import { getFaqsForPage } from '@/data/faqs';
import { PAGES, SERVICE_PAGE_KEYS } from '@/data/seo';
import { DEFAULT_SERVICE_DETAIL, SERVICE_DETAILS } from '@/data/serviceDetails';
import { SERVICES } from '@/data/services';
import { buildMetadata } from '@/lib/seo/metadata';
import { serviceSchema } from '@/lib/seo/schema';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

function resolve(slug: string) {
  const service = SERVICES.find((s) => s.id === slug);
  const key = SERVICE_PAGE_KEYS[slug];
  if (!service || !key) return null;
  return { service, page: PAGES[key], key, content: SERVICE_CONTENT[slug] };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const resolved = resolve((await params).slug);
  if (!resolved) return { title: 'Treatment not found' };
  return buildMetadata({ ...resolved.page, image: resolved.service.image });
}

export default async function ServicePage({ params }: Params) {
  const resolved = resolve((await params).slug);
  if (!resolved) notFound();
  const { service, page, key, content } = resolved;
  const details = SERVICE_DETAILS[service.title] ?? DEFAULT_SERVICE_DETAIL;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: page.name, path: page.path },
  ];

  return (
    <PageShell>
      <JsonLd data={serviceSchema(page)} />
      <ServiceHero page={page} image={service.image} intro={content.intro} crumbs={crumbs} />
      <ContentSections sections={content.sections} />
      <ServiceBenefits name={page.name} benefits={details.benefits} />
      <ServiceProcess name={page.name} steps={details.process} />
      <FaqSection faqs={getFaqsForPage(page.path)} heading={`${page.name}: frequently asked questions`} />
      <FlagshipLinks exclude={key} />
      <RelatedLinks links={content.related ?? []} />
      <VisitAndBook />
    </PageShell>
  );
}
