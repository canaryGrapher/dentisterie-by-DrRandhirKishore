import { PageContent } from '../types';

export const COSMETIC_CONTENT: PageContent = {
  intro:
    'Cosmetic dentistry improves how your teeth look: their colour, shape, size and alignment. At Dentisterie in Greater Kailash 1 you can choose a single treatment such as whitening, or a complete smile design that combines several options into one plan.',
  sections: [
    {
      id: 'options',
      heading: 'Choose your cosmetic option',
      cards: [
        { title: 'Smile Design', text: 'A complete, digitally planned makeover. See your new smile before treatment begins.', href: '/services/smile-design' },
        { title: 'Porcelain Veneers', text: 'Change the shape and shade of front teeth. Planned inside our smile design process.', href: '/services/smile-design#options' },
        { title: 'Teeth Whitening', text: 'Brighten your natural teeth safely with professional whitening.', href: '/services/whitening' },
        { title: 'Clear Aligners', text: 'Straighten crowded or gapped teeth discreetly.', href: '/services/invisalign' },
        { title: 'CAD-CAM Crowns', text: 'Rebuild broken or heavily filled teeth with natural-looking crowns.', href: '/services/cad-cam' },
      ],
    },
    {
      id: 'which',
      heading: 'Not sure which is right for you?',
      paragraphs: [
        'If your main concern is colour, whitening may be all you need. If teeth are crooked, aligners move them into place. If teeth are chipped, worn or uneven in shape, veneers are often the answer. Many people combine these, which is exactly what smile design plans for.',
      ],
    },
  ],
  related: [
    { label: 'Smile Design, Veneers or Aligners?', href: '/blog/smile-design-veneers-or-aligners' },
    { label: 'Smile Gallery', href: '/smile-gallery' },
  ],
};
