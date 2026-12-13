import StandardPage from '@/components/page/StandardPage';
import { DENTIST_GK2_CONTENT } from '@/data/content/pages/dentistGk2';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata(PAGES.dentistGk2);

export default function DentistNearGk2Page() {
  return <StandardPage pageKey="dentistGk2" content={DENTIST_GK2_CONTENT} />;
}
