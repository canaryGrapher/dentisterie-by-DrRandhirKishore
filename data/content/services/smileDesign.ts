import { PageContent } from '../types';

export const SMILE_DESIGN_CONTENT: PageContent = {
  intro:
    'Smile design is a planned makeover of your smile in which you see the result digitally before treatment begins. At Dentisterie in Greater Kailash 1, Delhi, Dr. Randhir Kishore designs your new smile around your face, then uses veneers, whitening, aligners or a combination to achieve it.',
  sections: [
    {
      id: 'preview',
      heading: 'See your new smile first',
      paragraphs: [
        'We photograph your face and smile, scan your teeth and design the new smile on screen. You then try a mock-up in your own mouth, so you can judge the shape, length and shade in real light and request changes before anything permanent is made.',
      ],
    },
    {
      id: 'options',
      heading: 'Your options inside smile design',
      cards: [
        { title: 'Porcelain veneers', text: 'Thin porcelain shells that change the shape, size and colour of front teeth. Ideal for chipped, worn or uneven teeth.' },
        { title: 'Teeth whitening', text: 'Brightens your natural teeth. Often done first, so veneers or bonding can be matched to the new shade.', href: '/services/whitening' },
        { title: 'Clear aligners', text: 'Straighten teeth first so that less tooth needs to be prepared for veneers, or none at all.', href: '/services/invisalign' },
      ],
    },
    {
      id: 'process',
      heading: 'The 5-step smile design process',
      steps: [
        { title: 'Facial and smile analysis', text: 'Photos, video and scans show how your teeth relate to your lips, face and gum line.' },
        { title: 'Digital design', text: 'Your new smile is designed on screen. You review it with Dr. Kishore and agree the plan.' },
        { title: 'Trial mock-up', text: 'A temporary version of the new smile is placed over your teeth so you can see and feel it.' },
        { title: 'Crafting', text: 'Veneers or other restorations are made to the approved design, layer by layer, to look natural.' },
        { title: 'Bonding and review', text: 'Restorations are bonded under magnification, then checked for bite and comfort at a review visit.' },
      ],
    },
    {
      id: 'results',
      heading: 'Results gallery',
      paragraphs: [
        'See before and after smile design cases in our smile gallery. Every case is shared with written patient consent.',
      ],
    },
  ],
  related: [
    { label: 'Smile Design, Veneers or Aligners?', href: '/blog/smile-design-veneers-or-aligners' },
    { label: 'How Digital Smile Design Works', href: '/blog/how-digital-smile-design-works' },
    { label: 'Smile Gallery', href: '/smile-gallery' },
    { label: 'Cosmetic Dentistry', href: '/services/cosmetic' },
  ],
};
