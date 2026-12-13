import { PageContent } from '../types';

export const RCT_CONTENT: PageContent = {
  intro:
    'Root canal treatment removes infected or inflamed pulp from inside a tooth, cleans and seals the canals, and lets you keep your natural tooth. At Dentisterie in Greater Kailash 1, every root canal is done under a 20x dental microscope, which helps us find and clean tiny canals for a more comfortable, precise result.',
  sections: [
    {
      id: 'signs',
      heading: 'When do you need a root canal?',
      bullets: [
        'Lingering pain with hot or cold food and drinks',
        'Throbbing pain, or pain that wakes you at night',
        'A swollen gum or a pimple-like bump near a tooth',
        'A darkened tooth after an injury',
        'Deep decay or a crack that reaches the nerve',
      ],
    },
    {
      id: 'retreatment',
      heading: 'Root canal retreatment',
      paragraphs: [
        'Sometimes a tooth that had a root canal years ago becomes painful or infected again, often because a canal was missed or the seal broke down. Retreatment removes the old filling material, cleans the canals again and reseals the tooth.',
        'The microscope is especially valuable here: it helps locate extra or hidden canals that are the usual cause of failure. We assess each tooth with an X-ray or 3D scan to tell you honestly whether retreatment is likely to succeed.',
      ],
    },
    {
      id: 'photos',
      heading: 'Inside our root canal suite',
      paragraphs: [
        'Real photos of our microscope and treatment room, and treated cases shared with consent, are added here as they are taken.',
      ],
    },
  ],
  related: [
    { label: 'Is a Root Canal Painful?', href: '/blog/is-a-root-canal-painful' },
    { label: 'CAD-CAM Crowns', href: '/services/cad-cam' },
    { label: 'Emergency Dentist', href: '/emergency-dentist-gk-1' },
  ],
};
