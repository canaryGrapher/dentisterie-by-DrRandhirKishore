import { FaqGroup } from './types';

export const AFTERCARE: FaqGroup = {
  id: 'aftercare-and-results',
  title: 'Aftercare and results',
  faqs: [
    {
      question: 'How long do dental implants last?',
      answer:
        'With good home care and regular check-ups, implants can last for many years and often decades. The crown on top may need replacing after ten to fifteen years from normal wear. Not smoking, keeping gums healthy and wearing a night guard if you grind all help implants last longer.',
      link: '/blog/how-long-do-dental-implants-last',
      pages: ['/', '/services/implants', '/dental-implant-cost-delhi'],
    },
    {
      question: 'How do I keep my teeth whitening results?',
      answer:
        'Limit tea, coffee, red wine and tobacco, especially in the first 48 hours. Brush twice daily, clean between teeth, and keep up regular cleanings. Occasional top-ups with take-home trays can keep your shade bright. Results usually last from several months to a few years, depending on habits.',
      link: '/services/whitening',
      pages: ['/services/whitening'],
    },
    {
      question: 'How long do veneers last?',
      answer:
        'Well made porcelain veneers commonly last ten to fifteen years or more. Avoid biting very hard objects, wear a night guard if you grind, and keep up regular check-ups. Porcelain resists staining well, so veneers keep their colour better than natural teeth.',
      link: '/services/smile-design',
      pages: ['/services/smile-design', '/services/cosmetic'],
    },
    {
      question: 'Do I need a retainer after aligners?',
      answer:
        'Yes. Teeth tend to drift back after straightening, so a retainer is essential to keep your result. Most people wear a retainer every night at first, then several nights a week long-term. We will give you a retainer plan when your aligner treatment ends.',
      link: '/services/invisalign',
      pages: ['/services/invisalign'],
    },
    {
      question: 'How do I care for my teeth after a root canal?',
      answer:
        'Avoid chewing hard food on the tooth until the final crown or filling is placed. Mild tenderness for a few days is normal. Brush and floss as usual. Getting the permanent restoration done on time is important, because it protects the treated tooth from cracking.',
      link: '/services/rct',
      pages: ['/services/rct'],
    },
    {
      question: 'How do I care for a new crown?',
      answer:
        'Brush and clean between teeth around the crown just as you would a natural tooth, since the tooth beneath can still decay at the edges. Avoid using your teeth as tools and wear a night guard if you grind. Regular check-ups help your crown last for many years.',
      link: '/services/cad-cam',
      pages: ['/services/cad-cam'],
    },
  ],
};
