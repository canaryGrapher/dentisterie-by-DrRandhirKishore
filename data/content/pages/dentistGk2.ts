import { PageContent } from '../types';

export const DENTIST_GK2_CONTENT: PageContent = {
  intro:
    'If you live or work in GK-2 or Chittaranjan Park (CR Park), Dentisterie in neighbouring Greater Kailash 1 is a short drive away. We are at S-182, GK-1, open every day from 10 AM to 7 PM, for check-ups, root canals, implants, smile design and more.',
  sections: [
    {
      id: 'directions',
      heading: 'Directions from GK-2 and CR Park',
      bullets: [
        'From GK-2: a short drive west into Greater Kailash 1, usually under 10 minutes outside peak traffic',
        'From CR Park: head towards GK-1 via the main market roads, usually 10 to 15 minutes',
        'Use the Google Maps link below for live directions to S-182, GK-1',
      ],
    },
    {
      id: 'parking',
      heading: 'Parking',
      paragraphs: [
        'Call or WhatsApp us before you set out and our team will guide you to the most convenient parking near the clinic.',
      ],
    },
    {
      id: 'hours',
      heading: 'Clinic hours',
      paragraphs: ['Monday to Sunday, 10:00 AM to 7:00 PM. Weekend appointments make it easy to fit visits around work.'],
    },
    {
      id: 'reviews',
      heading: 'Reviews from neighbours',
      paragraphs: ['Many of our patients come from GK-2, CR Park and nearby South Delhi neighbourhoods. Read their experiences on Google.'],
    },
  ],
  related: [
    { label: 'Dentist in Greater Kailash 1', href: '/dentist-in-greater-kailash-1' },
    { label: 'Root Canal Treatment', href: '/services/rct' },
    { label: 'Dental Implants', href: '/services/implants' },
    { label: 'Emergency Dentist', href: '/emergency-dentist-gk-1' },
  ],
};
