import { CLINIC_INFO } from '@/data/clinic';
import { DEFAULT_OG_IMAGE, absoluteUrl } from '@/lib/site';
import { CLINIC_ID, DOCTOR_ID } from './clinic';

interface ArticleInput {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}

export function articleSchema(article: ArticleInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    url: absoluteUrl(article.path),
    mainEntityOfPage: absoluteUrl(article.path),
    image: DEFAULT_OG_IMAGE,
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    author: { '@type': 'Person', '@id': DOCTOR_ID, name: CLINIC_INFO.doctorName },
    publisher: { '@id': CLINIC_ID },
  };
}
