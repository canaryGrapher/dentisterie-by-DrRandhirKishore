import Image from 'next/image';
import StandardPage from '@/components/page/StandardPage';
import { PAGES } from '@/data/seo';
import { SMILE_CASES } from '@/data/smileCases';
import { buildMetadata } from '@/lib/seo/metadata';

/** Hidden from search until real, consented cases are added to data/smileCases.ts */
export const metadata = buildMetadata(PAGES.gallery, { noIndex: SMILE_CASES.length === 0 });

const CONTENT = {
  intro:
    'Every case in this gallery is a real Dentisterie patient who gave written consent to share their photos. Results vary from person to person, and your consultation will show what is realistic for you.',
  sections: [],
  related: [
    { label: 'Smile Design', href: '/services/smile-design' },
    { label: 'Full Mouth Rehabilitation', href: '/services/full-mouth-rehabilitation' },
    { label: 'Dental Implants', href: '/services/implants' },
  ],
};

export default function SmileGalleryPage() {
  const treatments = Array.from(new Set(SMILE_CASES.map((c) => c.treatment)));
  return (
    <StandardPage pageKey="gallery" content={CONTENT}>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {SMILE_CASES.length === 0 && (
            <p className="text-lg text-gray-600 max-w-3xl">
              We are adding consented before and after cases here. Ask at your consultation to see cases similar to yours.
            </p>
          )}
          {treatments.map((treatment) => (
            <div key={treatment} className="space-y-6">
              <h2 className="text-3xl font-serif-elegant italic text-brand-dark">{treatment}</h2>
              <div className="grid gap-8 md:grid-cols-2">
                {SMILE_CASES.filter((c) => c.treatment === treatment).map((c) => (
                  <figure key={c.id} className="bg-brand-cream rounded-[32px] p-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative aspect-square rounded-2xl overflow-hidden">
                        <Image src={c.beforeImage} fill alt={`${c.title}, before treatment`} className="object-cover" sizes="25vw" />
                      </div>
                      <div className="relative aspect-square rounded-2xl overflow-hidden">
                        <Image src={c.afterImage} fill alt={`${c.title}, after treatment`} className="object-cover" sizes="25vw" />
                      </div>
                    </div>
                    <figcaption className="p-4">
                      <h3 className="text-xl font-bold text-brand-dark">{c.title}</h3>
                      <p className="text-gray-600 mt-2">{c.summary}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </StandardPage>
  );
}
