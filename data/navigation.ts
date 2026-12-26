import { BOOK_HREF } from '@/lib/site';

export interface NavLink {
  name: string;
  href: string;
  children?: NavLink[];
}

/** Treatments listed under the Treatments menu. Smile Design stays a top-level link. */
export const TREATMENT_NAV: NavLink[] = [
  { name: 'Full Mouth Rehabilitation', href: '/services/full-mouth-rehabilitation' },
  { name: 'Root Canal Treatment', href: '/services/rct' },
  { name: 'Dental Implants', href: '/services/implants' },
  { name: 'Cosmetic Dentistry', href: '/services/cosmetic' },
  { name: 'Invisalign and Aligners', href: '/services/invisalign' },
  { name: 'Teeth Whitening', href: '/services/whitening' },
  { name: 'CAD-CAM Crowns', href: '/services/cad-cam' },
];

/** Main menu: Smile Design stays visible, other treatments sit under Treatments, then Gallery, FAQs and Blog. */
export const MAIN_NAV: NavLink[] = [
  { name: 'Smile Design', href: '/services/smile-design' },
  { name: 'International', href: '/international-patients' },
  { name: 'Treatments', href: '/#treatments', children: TREATMENT_NAV },
  { name: 'Gallery', href: '/smile-gallery' },
  { name: 'FAQs', href: '/faq' },
  { name: 'Blog', href: '/blog' },
];

export const BOOK_LINK: NavLink = { name: 'Book Appointment', href: BOOK_HREF };

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: 'Flagship care',
    links: [
      { name: 'Smile Design', href: '/services/smile-design' },
      { name: 'Full Mouth Rehabilitation', href: '/services/full-mouth-rehabilitation' },
      { name: 'International Patients', href: '/international-patients' },
    ],
  },
  {
    title: 'Treatments',
    links: [
      { name: 'Root Canal Treatment', href: '/services/rct' },
      { name: 'Dental Implants', href: '/services/implants' },
      { name: 'Cosmetic Dentistry', href: '/services/cosmetic' },
      { name: 'Invisalign and Aligners', href: '/services/invisalign' },
      { name: 'Teeth Whitening', href: '/services/whitening' },
      { name: 'CAD-CAM Crowns', href: '/services/cad-cam' },
    ],
  },
  {
    title: 'Clinic',
    links: [
      { name: 'Dr. Randhir Kishore', href: '/dr-randhir-kishore' },
      { name: 'Dentist in GK-1', href: '/dentist-in-greater-kailash-1' },
      { name: 'Dentist near GK-2', href: '/dentist-near-gk-2' },
      { name: 'Emergency Dentist', href: '/emergency-dentist-gk-1' },
      { name: 'Implant Cost Guide', href: '/dental-implant-cost-delhi' },
      { name: 'Smile Gallery', href: '/smile-gallery' },
      { name: 'FAQs', href: '/faq' },
      { name: 'Blog', href: '/blog' },
    ],
  },
];
