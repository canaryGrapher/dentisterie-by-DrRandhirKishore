import { describe, expect, it } from 'vitest';
import { ALL_FAQS, FAQ_GROUPS, getFaqsForPage } from '@/data/faqs';

const words = (text: string) => text.trim().split(/\s+/).length;

describe('FAQ bank', () => {
  it('has the 6 question groups from the brief and about 40 questions', () => {
    expect(FAQ_GROUPS).toHaveLength(6);
    expect(ALL_FAQS.length).toBeGreaterThanOrEqual(36);
  });

  it('keeps answers close to the 40 to 60 word brief', () => {
    for (const faq of ALL_FAQS) {
      expect(words(faq.answer), faq.question).toBeGreaterThanOrEqual(35);
      expect(words(faq.answer), faq.question).toBeLessThanOrEqual(65);
    }
  });

  it('has unique questions', () => {
    const questions = ALL_FAQS.map((f) => f.question);
    expect(new Set(questions).size).toBe(questions.length);
  });

  it('gives each flagship page six or more FAQs', () => {
    for (const path of ['/services/smile-design', '/services/full-mouth-rehabilitation', '/international-patients']) {
      expect(getFaqsForPage(path).length, path).toBeGreaterThanOrEqual(6);
    }
  });

  it('respects the limit', () => {
    expect(getFaqsForPage('/', 4)).toHaveLength(4);
  });

  it('uses no em dashes', () => {
    for (const faq of ALL_FAQS) expect(faq.answer + faq.question).not.toContain('—');
  });
});
