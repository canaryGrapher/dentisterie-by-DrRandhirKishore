import { PageContent } from '../types';

export const INVISALIGN_CONTENT: PageContent = {
  intro:
    'Clear aligners are a series of thin, removable trays that gradually straighten your teeth without metal braces. At Dentisterie in Greater Kailash 1, treatment is planned on a 3D digital model, so you can see how your teeth will move and roughly how long it will take before you start.',
  sections: [
    {
      id: 'who-suits',
      heading: 'Who suits clear aligners?',
      bullets: [
        'Adults and teenagers with mild to moderate crowding',
        'Gaps between teeth',
        'Some overbite, underbite and crossbite cases',
        'Teeth that have shifted after earlier braces',
        'People who can wear aligners about 22 hours a day',
      ],
    },
    {
      id: 'process',
      heading: 'How aligner treatment works',
      steps: [
        { title: 'Scan and assessment', text: 'A digital scan and photos replace messy impressions. We check gums and teeth are healthy first.' },
        { title: 'Digital plan', text: 'Your tooth movements are planned on screen. You see the expected result and number of aligners.' },
        { title: 'Wear and switch', text: 'You wear each set for one to two weeks, removing them only to eat, drink anything but water, and brush.' },
        { title: 'Reviews', text: 'Short check-ups every few weeks keep treatment on track.' },
      ],
    },
    {
      id: 'duration',
      heading: 'How long does it take?',
      paragraphs: [
        'Simple cases can finish in around six months. Most adult cases take between twelve and eighteen months. Wearing your aligners consistently is the biggest factor in finishing on time.',
      ],
    },
    {
      id: 'retainers',
      heading: 'Retainers after aligners',
      paragraphs: [
        'Teeth naturally tend to drift back after straightening. A retainer keeps your result, usually worn every night at first and then a few nights a week long-term.',
      ],
    },
  ],
  related: [
    { label: 'Smile Design, Veneers or Aligners?', href: '/blog/smile-design-veneers-or-aligners' },
    { label: 'Smile Design', href: '/services/smile-design' },
    { label: 'Cosmetic Dentistry', href: '/services/cosmetic' },
  ],
};
