import { CLINIC_INFO } from '@/data/clinic';
import { DOCTOR_PHOTO, absoluteUrl } from '@/lib/site';
import { CLINIC_ID, DOCTOR_ID } from './clinic';

/** Person schema for the doctor page, so search engines and AI tools can identify him. */
export function doctorSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': DOCTOR_ID,
    name: CLINIC_INFO.doctorName,
    url: absoluteUrl('/dr-randhir-kishore'),
    image: DOCTOR_PHOTO,
    jobTitle: 'Dentist and Implantologist',
    description:
      'Dentist with 17+ years of experience, an MS in Implantology from Italy and a focus on microscopic endodontics. Founder of Dentisterie, Greater Kailash 1, New Delhi.',
    worksFor: { '@id': CLINIC_ID },
    knowsAbout: [
      'Dental implants',
      'Smile design',
      'Full mouth rehabilitation',
      'Microscopic endodontics',
      'CAD-CAM crowns',
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'BDS' },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'MS in Implantology (Italy)' },
    ],
  };
}
