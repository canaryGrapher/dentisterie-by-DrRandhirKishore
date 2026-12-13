import { CORE_PAGES } from './corePages';
import { SUPPORT_PAGES } from './supportPages';
import { PageSeo } from './types';

export const PAGES = { ...CORE_PAGES, ...SUPPORT_PAGES };
export type PageKey = keyof typeof PAGES;

/** Service id (as used in /services/[slug]) to its page entry. */
export const SERVICE_PAGE_KEYS: Record<string, PageKey> = {
  'smile-design': 'smileDesign',
  'full-mouth-rehabilitation': 'fullMouth',
  rct: 'rct',
  implants: 'implants',
  cosmetic: 'cosmetic',
  invisalign: 'invisalign',
  whitening: 'whitening',
  'cad-cam': 'cadCam',
};

export const FLAGSHIP_KEYS: PageKey[] = ['smileDesign', 'fullMouth', 'international'];

export function getPage(key: PageKey): PageSeo {
  return PAGES[key];
}

export type { PageSeo };
