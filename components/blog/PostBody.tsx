import { BulletList } from '@/components/page/SectionParts';
import { BlogSection } from '@/data/blog/types';

export default function PostBody({ sections }: { sections: BlogSection[] }) {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-12">
      {sections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <h2 className="text-3xl font-serif-elegant italic text-brand-dark">{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="text-lg text-gray-700 leading-relaxed">{p}</p>
          ))}
          {section.bullets && <BulletList items={section.bullets} />}
        </section>
      ))}
    </div>
  );
}
