import { PageContent } from '../types';

export const EMERGENCY_CONTENT: PageContent = {
  intro:
    'If you have tooth pain, a broken tooth or a swollen gum, call Dentisterie in Greater Kailash 1 and we will do our best to see you the same day. We are open every day from 10 AM to 7 PM. If you have facial swelling spreading to the eye or neck, fever or difficulty breathing or swallowing, go to a hospital emergency department straight away.',
  sections: [
    {
      id: 'first-steps',
      heading: 'First steps while you wait',
      cards: [
        { title: 'Toothache', text: 'Rinse with warm salt water, floss gently to remove trapped food and take a painkiller you normally tolerate. Do not put aspirin on the gum.' },
        { title: 'Broken or chipped tooth', text: 'Rinse your mouth, keep any broken pieces in milk and cover sharp edges with sugar-free gum or wax.' },
        { title: 'Knocked-out tooth', text: 'Hold it by the crown, not the root. Rinse briefly, try to put it back in the socket or keep it in milk, and come in immediately.' },
        { title: 'Swelling or abscess', text: 'Use a cold compress on the outside of the cheek and call us. Do not apply heat.' },
        { title: 'Lost crown or filling', text: 'Keep the crown safe and avoid chewing on that side. A temporary dental cement from a pharmacy can help for a short time.' },
        { title: 'Bleeding after an extraction', text: 'Bite firmly on clean gauze for 20 minutes. Call us if it does not settle.' },
      ],
    },
    {
      id: 'what-we-do',
      heading: 'What happens at your emergency visit',
      paragraphs: [
        'We find the cause of the pain with an examination and X-ray, relieve it, and explain your options. Many painful teeth can be saved with a root canal, which we perform under a 20x microscope.',
      ],
    },
    {
      id: 'hours',
      heading: 'Emergency hours',
      paragraphs: ['Monday to Sunday, 10:00 AM to 7:00 PM. Calling ahead helps us prepare and see you sooner.'],
    },
  ],
  related: [
    { label: 'Root Canal Treatment', href: '/services/rct' },
    { label: 'Is a Root Canal Painful?', href: '/blog/is-a-root-canal-painful' },
    { label: 'Dentist in Greater Kailash 1', href: '/dentist-in-greater-kailash-1' },
  ],
};
