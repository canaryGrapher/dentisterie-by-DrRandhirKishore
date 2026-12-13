import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { PAGES } from '@/data/seo';
import { SMILE_CASES } from '@/data/smileCases';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.values(PAGES)
    .filter((page) => page.path !== '/smile-gallery' || SMILE_CASES.length > 0)
    .map((page) => ({
      url: absoluteUrl(page.path),
      changeFrequency: 'monthly' as const,
      priority: page.priority,
    }));

  const posts = BLOG_POSTS.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.datePublished,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }));

  return [...pages, ...posts];
}
