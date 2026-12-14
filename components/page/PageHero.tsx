import Breadcrumbs from './Breadcrumbs';
import CtaButtons from './CtaButtons';
import { Crumb } from '@/lib/seo/schema';

interface PageHeroProps {
  h1: string;
  subheading: string;
  intro?: string;
  crumbs: Crumb[];
  callFirst?: boolean;
}

export default function PageHero({ h1, subheading, intro, crumbs, callFirst }: PageHeroProps) {
  return (
    <section className="bg-brand-offwhite pt-36 pb-16 md:pt-44 md:pb-20 border-b border-brand-stone/30">
      <div className="max-w-5xl mx-auto px-6 space-y-8">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="text-4xl md:text-6xl font-serif-elegant italic text-brand-dark leading-tight">{h1}</h1>
        <p className="text-xl md:text-2xl text-brand-purple font-light">{subheading}</p>
        {intro && <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">{intro}</p>}
        <CtaButtons callFirst={callFirst} />
      </div>
    </section>
  );
}
