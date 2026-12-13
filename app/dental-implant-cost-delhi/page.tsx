import StandardPage from '@/components/page/StandardPage';
import { IMPLANT_COST_CONTENT } from '@/data/content/pages/implantCost';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata(PAGES.implantCost);

export default function ImplantCostPage() {
  return <StandardPage pageKey="implantCost" content={IMPLANT_COST_CONTENT} />;
}
