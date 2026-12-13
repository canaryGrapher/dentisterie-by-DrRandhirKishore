import { describe, expect, it } from 'vitest';
import { SERVICE_CONTENT } from '@/data/content/services';
import { PAGES, SERVICE_PAGE_KEYS } from '@/data/seo';
import { SERVICES } from '@/data/services';

const pages = Object.values(PAGES);

describe('SEO page registry', () => {
  it('has the 18 pages from the sitemap', () => {
    expect(pages).toHaveLength(18);
  });

  it.each(['path', 'title', 'h1'] as const)('has a unique %s for every page', (field) => {
    const values = pages.map((page) => page[field]);
    expect(new Set(values).size).toBe(values.length);
  });

  it('keeps descriptions between 70 and 160 characters', () => {
    for (const page of pages) {
      expect(page.description.length, page.path).toBeGreaterThanOrEqual(70);
      expect(page.description.length, page.path).toBeLessThanOrEqual(160);
    }
  });

  it('uses no em dashes in visible SEO text', () => {
    for (const page of pages) {
      expect(`${page.title}${page.description}${page.h1}${page.subheading}`).not.toContain('—');
    }
  });

  it('maps every service to a registry page and page copy', () => {
    for (const service of SERVICES) {
      expect(SERVICE_PAGE_KEYS[service.id], service.id).toBeDefined();
      expect(SERVICE_CONTENT[service.id], service.id).toBeDefined();
      expect(PAGES[SERVICE_PAGE_KEYS[service.id]].path).toBe(`/services/${service.id}`);
    }
  });
});
