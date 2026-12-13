import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { BLOG_POSTS } from '@/data/blog';
import { SMILE_CASES } from '@/data/smileCases';

describe('sitemap and robots', () => {
  const urls = sitemap().map((entry) => entry.url);

  it('lists every blog post', () => {
    for (const post of BLOG_POSTS) expect(urls).toContain(`https://dentisterie.co.in/blog/${post.slug}`);
  });

  it('leaves out the gallery while it has no consented cases', () => {
    const hasGallery = urls.includes('https://dentisterie.co.in/smile-gallery');
    expect(hasGallery).toBe(SMILE_CASES.length > 0);
  });

  it('has no duplicate URLs', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('points robots at the sitemap', () => {
    expect(robots().sitemap).toBe('https://dentisterie.co.in/sitemap.xml');
  });
});
