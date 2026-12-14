export interface SmileCase {
  id: string;
  treatment: 'Smile Design' | 'Veneers' | 'Full Mouth Rehabilitation' | 'Implants' | 'Aligners' | 'Whitening';
  title: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  /** Must be true: only cases with written patient consent are published */
  consentOnFile: true;
}

/**
 * Real patient cases for /smile-gallery. Add cases here only with written consent.
 * While this list is empty the gallery page is hidden from search (noindex) and the sitemap.
 */
export const SMILE_CASES: SmileCase[] = [];
