import { PageContent } from '../types';

export const IMPLANT_COST_CONTENT: PageContent = {
  intro:
    'The cost of a dental implant in Delhi depends on four main things: the implant system, whether you need bone grafting, the type of crown, and how many teeth are being replaced. A single quoted number rarely tells the full story, so this guide explains what changes the price and what a fair estimate should include.',
  sections: [
    {
      id: 'factors',
      heading: 'What decides the price',
      cards: [
        { title: 'Implant system', text: 'Established brands with long clinical track records and wide availability of parts usually cost more, but are easier to maintain over decades.' },
        { title: 'Bone grafting or sinus lift', text: 'If the 3D scan shows too little bone, grafting adds a step, time and cost. Many patients do not need it.' },
        { title: 'Crown material', text: 'Zirconia and all-ceramic crowns look more natural and cost more than metal-ceramic crowns.' },
        { title: 'Number of teeth', text: 'Replacing several teeth or a full arch may need fewer implants than teeth, using implant bridges.' },
        { title: 'Planning and guides', text: '3D imaging and a printed surgical guide add to planning but improve accuracy and comfort.' },
        { title: 'Temporary teeth', text: 'A temporary tooth during healing may be included or charged separately.' },
      ],
    },
    {
      id: 'included',
      heading: 'What should be included in an estimate',
      bullets: [
        'Consultation, 3D scan and treatment planning',
        'The implant and the surgical procedure',
        'Any grafting, listed separately',
        'The abutment that connects implant and crown',
        'The final crown, with the material named',
        'Follow-up and review visits',
      ],
    },
    {
      id: 'questions',
      heading: 'Questions to ask before you choose',
      bullets: [
        'Which implant brand will you use, and will parts be available in the future?',
        'Does the price include the abutment and the crown?',
        'Will I need grafting, and how will you confirm that?',
        'Who places the implant, and how much implant training do they have?',
        'What happens if the implant does not integrate?',
      ],
    },
    {
      id: 'consult',
      heading: 'Get a written estimate',
      paragraphs: [
        'Book a consultation at our Greater Kailash 1 clinic. After a 3D scan, Dr. Randhir Kishore will explain your options and give you a written, itemised estimate. Payment can be split across treatment stages.',
      ],
    },
  ],
  related: [
    { label: 'Dental Implants', href: '/services/implants' },
    { label: 'Full Mouth Rehabilitation', href: '/services/full-mouth-rehabilitation' },
    { label: 'How Long Do Dental Implants Last?', href: '/blog/how-long-do-dental-implants-last' },
    { label: 'International Patients', href: '/international-patients' },
  ],
};
