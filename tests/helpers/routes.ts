import { BLOG_POSTS } from '@/data/blog';
import { PAGES } from '@/data/seo';

/** Every route the site builds, for checking internal links. */
export const KNOWN_ROUTES = new Set<string>([
  ...Object.values(PAGES).map((page) => page.path),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
]);

/** True if an internal href points at a page that exists (hash fragments ignored). */
export function isKnownRoute(href: string): boolean {
  if (href.startsWith('http') || href.startsWith('tel:')) return true;
  const path = href.split('#')[0] || '/';
  return KNOWN_ROUTES.has(path);
}
