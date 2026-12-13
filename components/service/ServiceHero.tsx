import Image from 'next/image';
import Breadcrumbs from '@/components/page/Breadcrumbs';
import CtaButtons from '@/components/page/CtaButtons';
import { PageSeo } from '@/data/seo/types';
import { Crumb } from '@/lib/seo/schema';

interface ServiceHeroProps {
  page: PageSeo;
  image: string;
  intro: string;
  crumbs: Crumb[];
}

export default function ServiceHero({ page, image, intro, crumbs }: ServiceHeroProps) {
  return (
    <section className="bg-brand-offwhite pt-32 md:pt-40 pb-16 border-b border-brand-stone/30">
      <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-2 items-center">
        <div className="space-y-7">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="text-4xl md:text-6xl font-serif-elegant italic text-brand-dark leading-tight">{page.h1}</h1>
          <p className="text-xl md:text-2xl text-brand-purple font-light">{page.subheading}</p>
          <p className="text-lg text-gray-600 leading-relaxed">{intro}</p>
          <CtaButtons />
        </div>
        <div className="relative aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl border-[12px] border-white">
          <Image src={image} fill priority alt={`${page.name} at Dentisterie, Greater Kailash 1`} className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
