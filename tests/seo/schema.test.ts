import { describe, expect, it } from 'vitest';
import { ALL_FAQS } from '@/data/faqs';
import { PAGES } from '@/data/seo';
import { breadcrumbSchema, clinicSchema, doctorSchema, faqSchema, serviceSchema } from '@/lib/seo/schema';
import { GEO } from '@/lib/site';

describe('structured data', () => {
  it('describes the clinic with the confirmed map pin', () => {
    const clinic = clinicSchema();
    expect(clinic['@type']).toBe('Dentist');
    expect(clinic.url).toBe('https://dentisterie.co.in');
    expect(clinic.geo).toMatchObject({ latitude: GEO.latitude, longitude: GEO.longitude });
    expect(GEO).toEqual({ latitude: 28.548528, longitude: 77.234769 });
  });

  it('links the doctor to the clinic', () => {
    expect(doctorSchema().worksFor['@id']).toBe(clinicSchema()['@id']);
  });

  it('numbers breadcrumbs from 1 with absolute URLs', () => {
    const crumbs = breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'FAQs', path: '/faq' }]);
    expect(crumbs.itemListElement.map((item) => item.position)).toEqual([1, 2]);
    expect(crumbs.itemListElement[1].item).toBe('https://dentisterie.co.in/faq');
  });

  it('builds a FAQPage with one question per FAQ', () => {
    const schema = faqSchema(ALL_FAQS.slice(0, 3));
    expect(schema.mainEntity).toHaveLength(3);
    expect(schema.mainEntity[0].acceptedAnswer.text).toBe(ALL_FAQS[0].answer);
  });

  it('builds a procedure for a service page', () => {
    expect(serviceSchema(PAGES.rct).url).toBe('https://dentisterie.co.in/services/rct');
  });
});
