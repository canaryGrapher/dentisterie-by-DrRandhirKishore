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
    const links = [
      ...MAIN_NAV.flatMap((link) => [link, ...(link.children ?? [])]),
      ...FOOTER_COLUMNS.flatMap((c) => c.links),
    ];
    for (const link of links) expect(isKnownRoute(link.href), link.href).toBe(true);
  });

  it('keeps Smile Design in the menu and lists the other treatments under Treatments', () => {
    expect(MAIN_NAV.map((l) => l.href)).toContain('/services/smile-design');
    expect(MAIN_NAV.map((l) => l.href)).toContain('/smile-gallery');
    const treatments = MAIN_NAV.find((l) => l.name === 'Treatments');
    expect(treatments?.children?.map((l) => l.href)).toEqual([
      '/services/full-mouth-rehabilitation',
      '/services/rct',
      '/services/implants',
      '/services/cosmetic',
      '/services/invisalign',
      '/services/whitening',
      '/services/cad-cam',
    ]);
    expect(treatments?.children?.some((l) => l.href === '/services/smile-design')).toBe(false);
  });
});
