import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbSchema, Crumb } from '@/lib/seo/schema';

export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
        <ol className="flex flex-wrap items-center gap-2">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {isLast ? (
                  <span aria-current="page" className="text-brand-purple font-bold">{crumb.name}</span>
                ) : (
                  <Link href={crumb.path} className="hover:text-brand-purple transition-colors">{crumb.name}</Link>
                )}
                {!isLast && <span aria-hidden="true">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
