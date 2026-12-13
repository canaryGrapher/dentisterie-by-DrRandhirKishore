import Link from 'next/link';
import { BlogPost } from '@/data/blog/types';

export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="bg-white rounded-[32px] p-8 border border-brand-stone/40 hover:shadow-xl transition-shadow flex flex-col">
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-purple">{post.category}</p>
      <h3 className="mt-3 text-2xl font-bold text-brand-dark leading-snug">
        <Link href={`/blog/${post.slug}`} className="hover:text-brand-purple transition-colors">{post.title}</Link>
      </h3>
      <p className="mt-3 text-gray-600 leading-relaxed flex-grow">{post.description}</p>
      <Link href={`/blog/${post.slug}`} className="mt-6 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-purple">
        Read article
      </Link>
    </article>
  );
}
