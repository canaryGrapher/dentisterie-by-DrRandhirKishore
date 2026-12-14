import { CLINIC_INFO } from '@/data/clinic';
import { ACTIVE_SOCIAL_LINKS, GOOGLE_BUSINESS_URL } from '@/data/social';
import { absoluteUrl, DEFAULT_OG_IMAGE, DOCTOR_PHOTO, GEO, LOGO_URL, POSTAL_CODE, SITE_URL } from '@/lib/site';

export const CLINIC_ID = `${SITE_URL}/#clinic`;
export const DOCTOR_ID = `${SITE_URL}/dr-randhir-kishore#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'S-182, Greater Kailash 1',
  addressLocality: 'New Delhi',
  addressRegion: 'Delhi',
  postalCode: POSTAL_CODE,
  addressCountry: 'IN',
};

/** The clinic as a local business. Rendered once, site-wide, from the root layout. */
export function clinicSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': CLINIC_ID,
    name: CLINIC_INFO.name,
    alternateName: `${CLINIC_INFO.name} by ${CLINIC_INFO.doctorName}`,
    description:
      'Premium dental clinic in Greater Kailash 1, New Delhi for smile design, full mouth rehabilitation, dental implants and microscopic root canal treatment.',
    url: SITE_URL,
    logo: LOGO_URL,
    image: [DOCTOR_PHOTO, DEFAULT_OG_IMAGE],
    telephone: CLINIC_INFO.contact.phone,
    email: CLINIC_INFO.contact.email,
    address: postalAddress,
    geo: { '@type': 'GeoCoordinates', ...GEO },
    hasMap: CLINIC_INFO.location.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    priceRange: '₹₹₹',
    areaServed: ['Greater Kailash', 'GK-2', 'Chittaranjan Park', 'South Delhi', 'New Delhi'],
    founder: { '@id': DOCTOR_ID },
    employee: { '@id': DOCTOR_ID },
    medicalSpecialty: ['Dentistry', 'Endodontics', 'Prosthodontics', 'Orthodontics'],
    sameAs: [GOOGLE_BUSINESS_URL, ...ACTIVE_SOCIAL_LINKS.map((link) => link.url)].filter(Boolean),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: CLINIC_INFO.name,
    publisher: { '@id': CLINIC_ID },
    inLanguage: 'en-IN',
  };
}

export function clinicRef() {
  return { '@id': CLINIC_ID, '@type': 'Dentist', name: CLINIC_INFO.name, url: absoluteUrl('/') };
}
