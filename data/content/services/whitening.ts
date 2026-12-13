import { PageContent } from '../types';

export const WHITENING_CONTENT: PageContent = {
  intro:
    'Professional teeth whitening lightens the natural colour of your teeth safely, under a dentist’s supervision. At Dentisterie in Greater Kailash 1 we check your teeth and gums first, protect your enamel and gums during treatment, and plan to keep sensitivity to a minimum.',
  sections: [
    {
      id: 'options',
      heading: 'What we offer',
      cards: [
        { title: 'In-clinic whitening', text: 'A single visit of about an hour for a noticeable change, with gums protected throughout.' },
        { title: 'Take-home trays', text: 'Custom trays and professional gel used at home over one to two weeks for a gradual result.' },
        { title: 'Combined approach', text: 'In-clinic whitening followed by trays, often the best way to reach and maintain a brighter shade.' },
      ],
      note: 'Crowns, veneers and fillings do not whiten. If you have these on front teeth, we plan whitening first and match any new work to the new shade.',
    },
    {
      id: 'sensitivity',
      heading: 'Sensitivity and enamel care',
      paragraphs: [
        'Some people feel short-lived sensitivity during or after whitening. We reduce it by checking for exposed roots and cracks first, using desensitising agents, and adjusting the strength and timing of the gel. Sensitivity normally settles within a day or two.',
      ],
    },
    {
      id: 'aftercare',
      heading: 'Aftercare',
      bullets: [
        'Avoid tea, coffee, red wine, turmeric-rich food and tobacco for 48 hours',
        'Use a sensitivity toothpaste for a few days if needed',
        'Keep up regular cleanings to remove surface stains',
        'Use occasional take-home top-ups to maintain the shade',
      ],
    },
  ],
  related: [
    { label: 'Smile Design', href: '/services/smile-design' },
    { label: 'Cosmetic Dentistry', href: '/services/cosmetic' },
  ],
};
