import StandardPage from '@/components/page/StandardPage';
import { INTERNATIONAL_CONTENT } from '@/data/content/pages/international';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';
import { serviceSchema } from '@/lib/seo/schema';

export const metadata = buildMetadata(PAGES.international);

export default function InternationalPatientsPage() {
  return <StandardPage pageKey="international" content={INTERNATIONAL_CONTENT} schema={[serviceSchema(PAGES.international)]} />;
}
