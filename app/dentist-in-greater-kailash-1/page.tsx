import StandardPage from '@/components/page/StandardPage';
import { DENTIST_GK1_CONTENT } from '@/data/content/pages/dentistGk1';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata(PAGES.dentistGk1);

export default function DentistGk1Page() {
  return <StandardPage pageKey="dentistGk1" content={DENTIST_GK1_CONTENT} />;
}
