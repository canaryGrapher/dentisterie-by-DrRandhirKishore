import Link from 'next/link';
import PostCard from '@/components/blog/PostCard';
import { FaqList } from '@/components/page/FaqSection';
import JsonLd from '@/components/seo/JsonLd';
import { getLatestPosts } from '@/data/blog';
import { getFaqsForPage } from '@/data/faqs';
import { faqSchema } from '@/lib/seo/schema';

/** Home block 6: four questions and the three latest articles. */
export default function HomeFaqBlog() {
  const faqs = getFaqsForPage('/', 4);
  const posts = getLatestPosts(3);

  return (
    <section id="faqs" className="py-24 bg-brand-offwhite scroll-mt-32">
      <JsonLd data={faqSchema(faqs)} />
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        <div className="max-w-4xl space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif-elegant italic text-brand-dark">Questions patients ask</h2>
          <FaqList faqs={faqs} showLinks />
          <Link href="/faq" className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">See all dental FAQs</Link>
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif-elegant italic text-brand-dark">From the blog</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => <PostCard key={post.slug} post={post} />)}
          </div>
          <Link href="/blog" className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">All articles</Link>
        </div>
      </div>
    </section>
  );
}
