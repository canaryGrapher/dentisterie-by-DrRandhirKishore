import { describe, expect, it } from 'vitest';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';

describe('buildMetadata', () => {
  it('sets an absolute canonical URL', () => {
    const meta = buildMetadata(PAGES.rct);
    expect(meta.alternates?.canonical).toBe('https://dentisterie.co.in/services/rct');
  });

  it('uses the plain title so the layout template adds the brand', () => {
    expect(buildMetadata(PAGES.rct).title).toBe(PAGES.rct.title);
  });

  it('uses an absolute title for the home page', () => {
    expect(buildMetadata(PAGES.home, { absoluteTitle: true }).title).toEqual({ absolute: PAGES.home.title });
  });

  it('adds noindex only when asked', () => {
    expect(buildMetadata(PAGES.gallery).robots).toBeUndefined();
    expect(buildMetadata(PAGES.gallery, { noIndex: true }).robots).toEqual({ index: false, follow: true });
  });

  it('includes the primary keyword first', () => {
    expect(buildMetadata(PAGES.implants).keywords?.[0]).toBe('dental implants greater kailash');
  });
});
