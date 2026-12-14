import { PageContent } from '../types';

export const IMPLANTS_CONTENT: PageContent = {
  intro:
    'A dental implant is a small titanium post placed in the jawbone to replace the root of a missing tooth, topped with a natural-looking crown. At Dentisterie in Greater Kailash 1, Dr. Randhir Kishore, who holds an MS in Implantology from Italy, plans each implant with 3D imaging and a surgical guide.',
  sections: [
    {
      id: 'who-suits',
      heading: 'Who are dental implants for?',
      bullets: [
        'One missing tooth, without cutting down the teeth next to it for a bridge',
        'Several missing teeth, replaced with implant crowns or an implant bridge',
        'All teeth in a jaw, as part of full mouth rehabilitation',
        'People with loose dentures who want fixed or more stable teeth',
      ],
    },
    {
      id: 'cost-factors',
      heading: 'What decides the cost of dental implants',
      bullets: [
        'The implant system and its long-term track record',
        'Whether bone grafting or a sinus lift is needed',
        'The crown material, such as zirconia or porcelain fused to metal',
        'The number of implants and whether a temporary tooth is needed',
      ],
      note: 'See our full dental implant cost guide for what to ask before you compare quotes.',
    },
    {
      id: 'full-mouth',
      heading: 'Missing many teeth?',
      paragraphs: [
        'If several teeth are missing or failing, a single coordinated plan usually works better than replacing teeth one at a time. Learn about full mouth rehabilitation with implants, crowns and implant supported dentures.',
      ],
      cards: [
        { title: 'Full Mouth Rehabilitation', text: 'One staged plan for the whole mouth, with temporary teeth between stages.', href: '/services/full-mouth-rehabilitation' },
        { title: 'Dental Implant Cost Guide', text: 'What changes the price and what is included in an estimate.', href: '/dental-implant-cost-delhi' },
      ],
    },
    {
      id: 'cases',
      heading: 'Real implant cases',
      paragraphs: ['Implant cases shared with written patient consent are shown in the smile gallery.'],
    },
  ],
  related: [
    { label: 'How Long Do Dental Implants Last?', href: '/blog/how-long-do-dental-implants-last' },
    { label: 'Implants or Dentures for a Full Mouth?', href: '/blog/implants-or-dentures-for-a-full-mouth' },
    { label: 'Smile Gallery', href: '/smile-gallery' },
  ],
};
