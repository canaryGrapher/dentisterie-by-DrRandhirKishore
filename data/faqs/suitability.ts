import { FaqGroup } from './types';

export const SUITABILITY: FaqGroup = {
  id: 'suitability',
  title: 'Suitability',
  faqs: [
    {
      question: 'Can I have dental implants if I have bone loss?',
      answer:
        'Often, yes. A 3D scan shows how much bone is available. If there is not enough, bone grafting or a sinus lift can build it up, or a different implant approach may be used. We will explain your options clearly after the scan, including any extra time or cost.',
      link: '/services/implants',
      pages: ['/services/implants', '/services/full-mouth-rehabilitation'],
    },
    {
      question: 'Who should avoid veneers?',
      answer:
        'Veneers may not suit people with active gum disease, untreated decay, very little enamel, or a strong grinding habit without a night guard. Badly crowded teeth may be better treated with aligners first. Your smile design consultation checks all of this before recommending veneers.',
      link: '/services/smile-design',
      pages: ['/services/smile-design', '/services/cosmetic'],
    },
    {
      question: 'Smile design, veneers or aligners: which is right for me?',
      answer:
        'Aligners move your own teeth and suit crowding or gaps. Veneers change the shape and colour of front teeth. Smile design is the plan that brings these together, often combining whitening, aligners and veneers. A digital preview helps you see which route gives the result you want.',
      link: '/blog/smile-design-veneers-or-aligners',
      pages: ['/', '/services/smile-design', '/services/cosmetic', '/services/invisalign'],
    },
    {
      question: 'Who needs full mouth rehabilitation?',
      answer:
        'It suits people with many missing, worn, broken or failing teeth, those with old dentures they struggle with, or patients whose bite has collapsed. If several teeth need work, one coordinated plan usually gives a better and longer lasting result than treating teeth one by one.',
      link: '/services/full-mouth-rehabilitation',
      pages: ['/services/full-mouth-rehabilitation'],
    },
    {
      question: 'Am I suitable for clear aligners?',
      answer:
        'Aligners suit most adults with mild to moderate crowding, gaps or bite issues, as long as gums are healthy. Some complex cases still need braces. You must be willing to wear the aligners about 22 hours a day. A digital scan will confirm whether aligners can achieve your goals.',
      link: '/services/invisalign',
      pages: ['/services/invisalign'],
    },
    {
      question: 'Is it a crown or a cap? What is the difference?',
      answer:
        'They are the same thing. A cap is simply the everyday name for a dental crown, which covers a damaged or weak tooth to protect it and restore its shape. CAD-CAM crowns are designed on a computer from a digital scan for a precise fit.',
      link: '/services/cad-cam',
      pages: ['/services/cad-cam'],
    },
    {
      question: 'Can a failed root canal be treated again?',
      answer:
        'Yes, in many cases. Root canal retreatment removes the old filling material, cleans any missed or reinfected canals and seals the tooth again. The microscope makes it much easier to find canals that were missed the first time. We assess each tooth to see if retreatment is likely to succeed.',
      link: '/services/rct',
      pages: ['/services/rct'],
    },
  ],
};
