import { PageContent } from '../types';

export const DOCTOR_CONTENT: PageContent = {
  intro:
    'Dr. Randhir Kishore is the founder of Dentisterie in Greater Kailash 1, New Delhi. He has more than 17 years of clinical experience, an MS in Implantology from Italy and a special interest in microscopic endodontics, smile design and full mouth rehabilitation.',
  sections: [
    {
      id: 'credentials',
      heading: 'Qualifications and training',
      bullets: [
        'BDS (Bachelor of Dental Surgery)',
        'MS in Implantology, Italy',
        'Advanced training in microscopic endodontics',
        'Clinical training in Rome and Houston',
        'More than 17 years of clinical practice',
      ],
    },
    {
      id: 'focus',
      heading: 'Areas of focus',
      cards: [
        { title: 'Dental implants', text: 'Single implants to full mouth cases, planned with 3D imaging and surgical guides.', href: '/services/implants' },
        { title: 'Smile design', text: 'Digitally planned smiles with veneers, whitening and aligners.', href: '/services/smile-design' },
        { title: 'Full mouth rehabilitation', text: 'Coordinated, staged plans for complex cases.', href: '/services/full-mouth-rehabilitation' },
        { title: 'Microscopic root canals', text: 'Root canal treatment and retreatment at 20x magnification.', href: '/services/rct' },
      ],
    },
    {
      id: 'approach',
      heading: 'Approach to care',
      paragraphs: [
        'Dr. Kishore believes a restoration should work as well as it looks. He takes time to explain options, shows patients their plan on screen before treatment, and prefers to save natural teeth wherever that is the better long-term choice.',
        'Patients often mention his calm manner, which helps anxious patients feel at ease.',
      ],
    },
  ],
  related: [
    { label: 'Dentist in Greater Kailash 1', href: '/dentist-in-greater-kailash-1' },
    { label: 'Smile Gallery', href: '/smile-gallery' },
    { label: 'Dentisterie Blog', href: '/blog' },
  ],
};
