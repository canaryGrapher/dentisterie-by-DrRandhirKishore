import { describe, expect, it } from 'vitest';
import { BLOG_POSTS } from '@/data/blog';
import { DENTIST_GK1_CONTENT } from '@/data/content/pages/dentistGk1';
import { DENTIST_GK2_CONTENT } from '@/data/content/pages/dentistGk2';
import { DOCTOR_CONTENT } from '@/data/content/pages/doctor';
import { EMERGENCY_CONTENT } from '@/data/content/pages/emergency';
import { IMPLANT_COST_CONTENT } from '@/data/content/pages/implantCost';
import { INTERNATIONAL_CONTENT } from '@/data/content/pages/international';
import { SERVICE_CONTENT } from '@/data/content/services';
import { PageContent } from '@/data/content/types';
import { ALL_FAQS } from '@/data/faqs';
import { FOOTER_COLUMNS, MAIN_NAV } from '@/data/navigation';
import { isKnownRoute } from '../helpers/routes';

const CONTENT: PageContent[] = [
  DENTIST_GK1_CONTENT, DENTIST_GK2_CONTENT, DOCTOR_CONTENT, EMERGENCY_CONTENT,
  IMPLANT_COST_CONTENT, INTERNATIONAL_CONTENT, ...Object.values(SERVICE_CONTENT),
];

function contentLinks(content: PageContent): string[] {
  const cardLinks = content.sections.flatMap((s) => s.cards ?? []).map((c) => c.href).filter(Boolean) as string[];
  return [...cardLinks, ...(content.related ?? []).map((r) => r.href)];
}

describe('internal links', () => {
  it('page copy links only to pages that exist', () => {
    for (const href of CONTENT.flatMap(contentLinks)) expect(isKnownRoute(href), href).toBe(true);
  });

  it('FAQ answers link to pages that exist', () => {
    for (const faq of ALL_FAQS) {
      expect(isKnownRoute(faq.link), faq.question).toBe(true);
      for (const page of faq.pages) expect(isKnownRoute(page), page).toBe(true);
    }
  });

  it('blog posts link to an existing service page', () => {
    for (const post of BLOG_POSTS) expect(isKnownRoute(post.servicePath), post.slug).toBe(true);
  });

  it('menu and footer link to pages that exist', () => {
    const links = [...MAIN_NAV, ...FOOTER_COLUMNS.flatMap((c) => c.links)];
    for (const link of links) expect(isKnownRoute(link.href), link.href).toBe(true);
  });

  it('puts the three flagship pages first in the menu', () => {
    expect(MAIN_NAV.slice(0, 3).map((l) => l.href)).toEqual([
      '/services/smile-design', '/services/full-mouth-rehabilitation', '/international-patients',
    ]);
  });
});
