export interface SocialLink {
  name: string;
  short: string;
  url: string;
}

/** Fill in each URL once confirmed. Icons with an empty URL are hidden. */
export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Facebook', short: 'FB', url: '' },
  { name: 'Instagram', short: 'IG', url: '' },
  { name: 'LinkedIn', short: 'LI', url: '' },
  { name: 'YouTube', short: 'YT', url: '' },
];

export const ACTIVE_SOCIAL_LINKS = SOCIAL_LINKS.filter((link) => link.url);

/** Google Business Profile URL, used in the clinic schema "sameAs". */
export const GOOGLE_BUSINESS_URL = '';
