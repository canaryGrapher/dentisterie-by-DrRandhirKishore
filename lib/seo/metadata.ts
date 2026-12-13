import type { Metadata } from 'next';
import { CLINIC_INFO } from '@/data/clinic';
import { PageSeo } from '@/data/seo/types';
import { absoluteUrl, DEFAULT_OG_IMAGE } from '@/lib/site';

interface BuildOptions {
  /** Use the title as-is, without the "| Dentisterie" template (home page). */
  absoluteTitle?: boolean;
  /** Keep the page out of search results (for example, an empty gallery). */
  noIndex?: boolean;
  ogType?: 'website' | 'article';
  publishedTime?: string;
}

/** Builds Next.js metadata for a page from its SEO registry entry. */
export function buildMetadata(page: PageSeo, options: BuildOptions = {}): Metadata {
  const url = absoluteUrl(page.path);
  const image = page.image ?? DEFAULT_OG_IMAGE;
  const fullTitle = options.absoluteTitle ? page.title : `${page.title} | ${CLINIC_INFO.name}`;

  return {
    title: options.absoluteTitle ? { absolute: page.title } : page.title,
    description: page.description,
    keywords: [page.primaryKeyword, ...page.secondaryKeywords],
    alternates: { canonical: url },
    openGraph: {
      type: options.ogType ?? 'website',
      locale: 'en_IN',
      url,
      siteName: CLINIC_INFO.name,
      title: fullTitle,
      description: page.description,
      images: [{ url: image, width: 1200, height: 630, alt: page.h1 }],
      ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: page.description,
      images: [image],
    },
    ...(options.noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
