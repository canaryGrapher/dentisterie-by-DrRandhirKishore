import { CLINIC_INFO } from './clinic';

export interface TrustItem {
  value: string;
  label: string;
  href?: string;
}

/** Home page trust strip. Replace the Google item with the live rating once confirmed. */
export const TRUST_ITEMS: TrustItem[] = [
  { value: '17+ years', label: 'Clinical experience' },
  { value: 'MS Implantology', label: 'Trained in Italy' },
  { value: '20x microscope', label: 'For precise root canals' },
  { value: 'Google reviews', label: 'Read what patients say', href: CLINIC_INFO.location.mapUrl },
];
