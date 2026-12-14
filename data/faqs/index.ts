import { AFTERCARE } from './aftercare';
import { COST_AND_PAYMENT } from './costAndPayment';
import { FEAR_AND_PAIN } from './fearAndPain';
import { INTERNATIONAL } from './international';
import { PROCESS_AND_TIME } from './processAndTime';
import { SUITABILITY } from './suitability';
import { Faq, FaqGroup } from './types';

export const FAQ_GROUPS: FaqGroup[] = [
  FEAR_AND_PAIN,
  COST_AND_PAYMENT,
  PROCESS_AND_TIME,
  SUITABILITY,
  AFTERCARE,
  INTERNATIONAL,
];

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((group) => group.faqs);

/** FAQs tagged for a given page path, in group order. */
export function getFaqsForPage(path: string, limit?: number): Faq[] {
  const faqs = ALL_FAQS.filter((faq) => faq.pages.includes(path));
  return limit ? faqs.slice(0, limit) : faqs;
}

export type { Faq, FaqGroup };
