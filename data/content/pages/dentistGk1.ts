import { PageContent } from '../types';

export const DENTIST_GK1_CONTENT: PageContent = {
  intro:
    'Dentisterie is a premium dental clinic at S-182, Greater Kailash 1 (GK 1), New Delhi, led by Dr. Randhir Kishore. We offer smile design, full mouth rehabilitation, dental implants, microscopic root canals, clear aligners, whitening and CAD-CAM crowns, and we are open every day from 10 AM to 7 PM.',
  sections: [
    {
      id: 'doctor',
      heading: 'Meet your dentist in GK 1',
      paragraphs: [
        'Dr. Randhir Kishore has more than 17 years of experience, an MS in Implantology from Italy and a special interest in microscopic endodontics. He personally plans every treatment at the clinic.',
      ],
      cards: [{ title: 'Dr. Randhir Kishore', text: 'Credentials, training and approach to care.', href: '/dr-randhir-kishore' }],
    },
    {
      id: 'treatments',
      heading: 'Treatments at our GK 1 clinic',
      cards: [
        { title: 'Smile Design', text: 'Preview your new smile digitally before treatment.', href: '/services/smile-design' },
        { title: 'Full Mouth Rehabilitation', text: 'One coordinated plan for many missing or worn teeth.', href: '/services/full-mouth-rehabilitation' },
        { title: 'Dental Implants', text: 'Planned with 3D imaging and surgical guides.', href: '/services/implants' },
        { title: 'Root Canal Treatment', text: 'Under a 20x microscope for precise, comfortable care.', href: '/services/rct' },
        { title: 'Invisalign and Aligners', text: 'Discreet teeth straightening, planned digitally.', href: '/services/invisalign' },
        { title: 'Teeth Whitening', text: 'Professional whitening with care for enamel.', href: '/services/whitening' },
        { title: 'CAD-CAM Crowns', text: 'Digitally designed crowns that fit precisely.', href: '/services/cad-cam' },
      ],
    },
    {
      id: 'location',
      heading: 'Finding us in Greater Kailash 1',
      paragraphs: [
        'We are at S-182, Greater Kailash 1, New Delhi 110048, easy to reach from GK-2, Kailash Colony, East of Kailash, CR Park, Defence Colony, Lajpat Nagar and Saket. Open the map for directions, or call us and we will guide you.',
      ],
    },
    {
      id: 'reviews',
      heading: 'What patients say',
      paragraphs: [
        'Patients describe gentle, unhurried care and a calm, comfortable clinic. Read our reviews on Google to hear from them directly.',
      ],
    },
  ],
  related: [
    { label: 'Dentist near GK-2 and CR Park', href: '/dentist-near-gk-2' },
    { label: 'Emergency Dentist', href: '/emergency-dentist-gk-1' },
    { label: 'Dental FAQs', href: '/faq' },
  ],
};
