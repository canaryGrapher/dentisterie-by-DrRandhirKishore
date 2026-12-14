import { FaqGroup } from './types';

export const FEAR_AND_PAIN: FaqGroup = {
  id: 'fear-and-pain',
  title: 'Fear and pain',
  faqs: [
    {
      question: 'Is a root canal painful?',
      answer:
        'Most patients say a root canal feels much like a filling. The tooth is fully numbed before we begin, and working under 20x magnification lets us clean the canals gently and precisely. Mild tenderness for a day or two afterwards is common and usually settles with simple pain relief.',
      link: '/services/rct',
      pages: ['/', '/services/rct', '/emergency-dentist-gk-1'],
    },
    {
      question: 'Is dental implant surgery painful?',
      answer:
        'Implant placement is done under local anaesthesia, so you should feel pressure but not pain. Guided, minimally invasive placement usually means less swelling. Most patients manage the next few days with ordinary pain relief and are back at work within a day or two, depending on how many implants are placed.',
      link: '/services/implants',
      pages: ['/services/implants', '/services/full-mouth-rehabilitation'],
    },
    {
      question: 'I am anxious about dentists. How do you help nervous patients?',
      answer:
        'Tell us at booking and we will plan a slower first visit. We explain each step before doing it, agree a signal for pausing, and use careful numbing so you stay comfortable. Many anxious patients find that seeing the plan on screen first makes the treatment feel far more manageable.',
      link: '/dr-randhir-kishore',
      pages: ['/dentist-in-greater-kailash-1'],
    },
    {
      question: 'Does teeth whitening hurt?',
      answer:
        'Whitening does not hurt, but some people feel temporary sensitivity during or after treatment. We check your teeth first, protect your gums, and can use desensitising agents to keep it mild. Sensitivity usually fades within a day or two. Tell us if you already have sensitive teeth before we start.',
      link: '/services/whitening',
      pages: ['/services/whitening'],
    },
    {
      question: 'Do veneers require drilling my teeth?',
      answer:
        'Most porcelain veneers need a thin layer of enamel to be shaped so they sit naturally, usually less than a millimetre. Sometimes very little or no preparation is needed. Your smile design preview shows the plan first, and we always aim to keep as much natural tooth as possible.',
      link: '/services/smile-design',
      pages: ['/services/smile-design', '/services/cosmetic'],
    },
    {
      question: 'What should I do if I have severe tooth pain right now?',
      answer:
        'Call us as soon as possible so we can see you quickly. Meanwhile, rinse with warm salt water, take an over-the-counter painkiller you normally tolerate, and avoid very hot, cold or sweet food. If you have facial swelling, fever or trouble swallowing, seek urgent medical care straight away.',
      link: '/emergency-dentist-gk-1',
      pages: ['/emergency-dentist-gk-1'],
    },
  ],
};
