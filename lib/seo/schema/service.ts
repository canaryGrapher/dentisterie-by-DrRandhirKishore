import { PageSeo } from '@/data/seo/types';
import { absoluteUrl } from '@/lib/site';
import { clinicRef } from './clinic';

/** A treatment page as a medical procedure offered by the clinic. */
export function serviceSchema(page: PageSeo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: page.name,
    description: page.description,
    url: absoluteUrl(page.path),
    procedureType: 'https://schema.org/TherapeuticProcedure',
    howPerformed: page.subheading,
    provider: clinicRef(),
  };
}
