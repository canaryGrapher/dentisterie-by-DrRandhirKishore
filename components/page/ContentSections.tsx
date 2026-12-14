import { ContentSection } from '@/data/content/types';
import { BulletList, CardGrid, StepList } from './SectionParts';

export default function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <>
      {sections.map((section, i) => (
        <section
          key={section.heading}
          id={section.id}
          className={`py-16 md:py-20 scroll-mt-32 ${i % 2 === 0 ? 'bg-white' : 'bg-brand-offwhite'}`}
        >
          <div className="max-w-5xl mx-auto px-6 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif-elegant italic text-brand-dark">{section.heading}</h2>
            {section.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)} className="text-lg text-gray-600 leading-relaxed">{p}</p>
            ))}
            {section.bullets && <BulletList items={section.bullets} />}
            {section.steps && <StepList steps={section.steps} />}
            {section.cards && <CardGrid cards={section.cards} />}
            {section.note && <p className="text-sm text-gray-500 italic border-l-2 border-brand-gold pl-4">{section.note}</p>}
          </div>
        </section>
      ))}
    </>
  );
}
