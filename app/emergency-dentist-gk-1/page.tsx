import StandardPage from '@/components/page/StandardPage';
import { EMERGENCY_CONTENT } from '@/data/content/pages/emergency';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata(PAGES.emergency);

export default function EmergencyDentistPage() {
  return <StandardPage pageKey="emergency" content={EMERGENCY_CONTENT} callFirst />;
}
