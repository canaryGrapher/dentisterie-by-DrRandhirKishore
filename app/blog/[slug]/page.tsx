import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/page/PageShell';
import PageHero from '@/components/page/PageHero';
import FlagshipLinks from '@/components/page/FlagshipLinks';
import VisitAndBook from '@/components/page/VisitAndBook';
import PostBody from '@/components/blog/PostBody';
import JsonLd from '@/components/seo/JsonLd';
import { BLOG_POSTS, getPost } from '@/data/blog';
import { BlogPost } from '@/data/blog/types';
import { CLINIC_INFO } from '@/data/clinic';
import { PageSeo } from '@/data/seo/types';
import { buildMetadata } from '@/lib/seo/metadata';
import { articleSchema } from '@/lib/seo/schema';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

function toPageSeo(post: BlogPost): PageSeo {
  return {
    path: `/blog/${post.slug}`,
    name: post.title,
    title: post.title,
    description: post.description,
    h1: post.title,
    subheading: `By ${CLINIC_INFO.doctorName}`,
    primaryKeyword: post.primaryKeyword,
    secondaryKeywords: [],
    priority: 0.5,
  };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: 'Article not found' };
  return buildMetadata(toPageSeo(post), { ogType: 'article', publishedTime: post.datePublished });
}

export default async function BlogPostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const page = toPageSeo(post);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: page.path },
  ];

  return (
    <PageShell>
      <JsonLd data={articleSchema({ title: post.title, description: post.description, path: page.path, datePublished: post.datePublished })} />
      <PageHero h1={post.title} subheading={page.subheading} intro={post.description} crumbs={crumbs} />
      <article className="bg-white">
        <PostBody sections={post.sections} />
        <div className="max-w-3xl mx-auto px-6 pb-16">
          <p className="text-lg text-gray-700 border-l-2 border-brand-gold pl-4">
            Learn more about{' '}
            <Link href={post.servicePath} className="text-brand-purple font-bold underline">{post.serviceName}</Link>{' '}
            at Dentisterie, Greater Kailash 1, or <Link href="/#contact" className="text-brand-purple font-bold underline">book a consultation</Link>.
          </p>
          <p className="mt-6 text-sm text-gray-500">
            This article is general information and not a substitute for an examination. Reviewed by {CLINIC_INFO.doctorName}.
          </p>
        </div>
      </article>
      <FlagshipLinks />
      <VisitAndBook />
    </PageShell>
  );
}
