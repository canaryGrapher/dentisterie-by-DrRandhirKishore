import { PageContent } from '../types';

export const CAD_CAM_CONTENT: PageContent = {
  intro:
    'A CAD-CAM crown is a tooth cap designed on a computer from a digital scan and milled from a solid block of ceramic or zirconia. At Dentisterie in Greater Kailash 1, our in-house digital workflow gives crowns a precise fit and natural shade, with fewer messy impressions.',
  sections: [
    {
      id: 'crown-vs-cap',
      heading: 'Crown vs cap: is there a difference?',
      paragraphs: [
        'No. Cap is simply the everyday word for a crown. Both describe a restoration that covers a weak, broken, heavily filled or root canal treated tooth to protect it and restore its shape and bite.',
      ],
    },
    {
      id: 'materials',
      heading: 'Crown materials',
      cards: [
        { title: 'Zirconia', text: 'Very strong and well suited to back teeth and people who grind. Modern zirconia also looks natural.' },
        { title: 'Lithium disilicate ceramic', text: 'Excellent translucency for front teeth where appearance matters most.' },
        { title: 'Layered ceramic', text: 'Hand-finished layers for the most lifelike result on highly visible teeth.' },
      ],
    },
    {
      id: 'timeline',
      heading: 'Steps and timeline',
      steps: [
        { title: 'Preparation', text: 'The tooth is shaped and any decay removed, under local anaesthesia.' },
        { title: 'Digital scan', text: 'A quick intraoral scan replaces traditional impression material.' },
        { title: 'Design and milling', text: 'The crown is designed on screen and milled in our digital lab.' },
        { title: 'Fitting', text: 'The crown is checked for fit, bite and shade, then bonded in place.' },
      ],
    },
    {
      id: 'full-mouth',
      heading: 'Many worn or broken teeth?',
      paragraphs: [
        'When many teeth need crowns, planning them together restores a healthy bite. See full mouth rehabilitation.',
      ],
      cards: [
        { title: 'Full Mouth Rehabilitation', text: 'One coordinated plan for worn, broken or missing teeth.', href: '/services/full-mouth-rehabilitation' },
      ],
    },
  ],
  related: [
    { label: 'Root Canal Treatment', href: '/services/rct' },
    { label: 'Dental Implants', href: '/services/implants' },
  ],
};
