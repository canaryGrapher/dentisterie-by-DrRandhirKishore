import { CLINIC_INFO } from '@/data/clinic';

/** Canonical origin for every URL the site emits (metadata, sitemap, schema). */
export const SITE_URL = 'https://dentisterie.co.in';

export const BOOK_HREF = '/#contact';
export const PHONE_HREF = `tel:${CLINIC_INFO.contact.phone.replace(/\s/g, '')}`;
export const WHATSAPP_HREF = `https://wa.me/${CLINIC_INFO.contact.whatsapp}`;

export const DEFAULT_OG_IMAGE =
  'https://ik.imagekit.io/dentisterie/Main%20Website/Dr.%20Randhir%20Kishore';
export const DOCTOR_PHOTO =
  'https://ik.imagekit.io/dentisterie/Main%20Website/Dr.%20Randhir%20Kishore?updatedAt=1766255791430';
export const LOGO_URL = `${SITE_URL}/favicons/web-app-manifest-512x512.png`;

/** Clinic pin. Verify against the Google Business Profile pin before launch. */
export const GEO = { latitude: 28.5504, longitude: 77.2419 };
export const POSTAL_CODE = '110048';

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path === '/' ? '' : path}`;
}
