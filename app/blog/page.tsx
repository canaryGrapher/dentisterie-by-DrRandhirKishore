import PageShell from '@/components/page/PageShell';
import PageHero from '@/components/page/PageHero';
import FlagshipLinks from '@/components/page/FlagshipLinks';
import VisitAndBook from '@/components/page/VisitAndBook';
import PostCard from '@/components/blog/PostCard';
import { BLOG_POSTS } from '@/data/blog';
import { PAGES } from '@/data/seo';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata(PAGES.blog);

export default function BlogIndexPage() {
  const page = PAGES.blog;
  const categories = Array.from(new Set(BLOG_POSTS.map((post) => post.category)));

  return (
    <PageShell>
      <PageHero h1={page.h1} subheading={page.subheading} crumbs={[{ name: 'Home', path: '/' }, { name: page.name, path: page.path }]} />
      {categories.map((category) => (
        <section key={category} className="py-14 bg-brand-offwhite">
          <div className="max-w-7xl mx-auto px-6 space-y-8">
            <h2 className="text-3xl font-serif-elegant italic text-brand-dark">{category}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {BLOG_POSTS.filter((post) => post.category === category).map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <FlagshipLinks />
      <VisitAndBook />
    </PageShell>
  );
}
