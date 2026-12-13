import { FaqGroup } from './types';

export const COST_AND_PAYMENT: FaqGroup = {
  id: 'cost-and-payment',
  title: 'Cost and payment',
  faqs: [
    {
      question: 'What decides the cost of a dental implant?',
      answer:
        'The main factors are the implant system used, whether you need bone grafting or a sinus lift, the type of crown, and how many teeth are being replaced. A 3D scan at your consultation lets us give a written estimate that lists each stage, so there are no surprises later.',
      link: '/dental-implant-cost-delhi',
      pages: ['/', '/services/implants', '/dental-implant-cost-delhi'],
    },
    {
      question: 'Do you offer payment plans?',
      answer:
        'Yes. For larger treatments such as full mouth rehabilitation or multiple implants, we can split payment across the stages of treatment. Our team will explain the options at your consultation, so you can plan the cost in a way that works for you before anything starts.',
      link: '/services/full-mouth-rehabilitation',
      pages: ['/services/implants', '/services/full-mouth-rehabilitation', '/dental-implant-cost-delhi'],
    },
    {
      question: 'How much does full mouth rehabilitation cost?',
      answer:
        'It depends on how many teeth need treatment and the approach chosen, for example implant bridges, crowns or implant supported dentures. Because every case is different, we give a staged written estimate after a full examination and 3D scan, rather than a single number that may not apply to you.',
      link: '/services/full-mouth-rehabilitation',
      pages: ['/services/full-mouth-rehabilitation'],
    },
    {
      question: 'Is it cheaper to have dental treatment in India?',
      answer:
        'Many patients from abroad find treatment in India costs considerably less than at home, even after travel. The real value comes from planning well: a remote consultation, a written estimate, and enough time in Delhi to complete each stage properly. We help you plan all of this before you book flights.',
      link: '/international-patients',
      pages: ['/international-patients'],
    },
    {
      question: 'Does the estimate include the crown as well as the implant?',
      answer:
        'Our written estimates list each part separately: consultation and scans, the implant, any grafting, the abutment and the final crown. This way you can see exactly what is included. Ask about anything that is not clear, and compare quotes on the same items when you look elsewhere.',
      link: '/dental-implant-cost-delhi',
      pages: ['/dental-implant-cost-delhi'],
    },
    {
      question: 'How much does professional teeth whitening cost?',
      answer:
        'Cost depends on whether you choose in-clinic whitening, take-home trays, or a combination. We check your teeth first, because existing crowns and fillings will not whiten and may change the plan. You will get a clear price at the consultation before any treatment begins.',
      link: '/services/whitening',
      pages: ['/services/whitening'],
    },
  ],
};
