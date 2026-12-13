import { PageContent } from '../types';

export const FULL_MOUTH_CONTENT: PageContent = {
  intro:
    'Full mouth rehabilitation is one coordinated plan to rebuild most or all of your teeth, using implants, crowns, bridges or implant supported dentures. At Dentisterie in Greater Kailash 1, Dr. Randhir Kishore plans the whole mouth digitally, then completes treatment in clear stages so you always have teeth.',
  sections: [
    {
      id: 'who-needs-it',
      heading: 'Who needs full mouth rehabilitation?',
      bullets: [
        'Many missing teeth, or teeth that are failing and cannot be saved',
        'Teeth worn down by grinding or acid erosion, with a collapsed bite',
        'Loose or uncomfortable dentures you want to replace with fixed teeth',
        'Several old crowns, bridges or fillings that are all failing at once',
        'Jaw discomfort linked to an uneven bite',
      ],
    },
    {
      id: 'options',
      heading: 'Treatment options',
      cards: [
        { title: 'Full mouth dental implants', text: 'Fixed teeth on a small number of implants per jaw, so you can eat and smile with confidence.', href: '/services/implants' },
        { title: 'Implant supported dentures', text: 'Dentures that click onto implants. Much more stable than conventional dentures and easier to clean.' },
        { title: 'Crowns for worn teeth', text: 'CAD-CAM crowns rebuild worn or broken teeth and restore a healthy bite height.', href: '/services/cad-cam' },
      ],
    },
    {
      id: 'staged-plan',
      heading: 'The staged plan and timeline',
      steps: [
        { title: 'Diagnosis and 3D scans', text: 'A full examination, 3D imaging, photos and bite records to understand every tooth and the jaw joints.' },
        { title: 'Digital design', text: 'We design the final teeth first, then plan implants and crowns to fit that design. You see and approve the plan.' },
        { title: 'Foundation work', text: 'Gum care, any extractions, bone grafting and implant placement, with temporary teeth so you are never without a smile.' },
        { title: 'Healing and trial teeth', text: 'While implants bond with the bone, you wear trial teeth to test the look, bite and speech.' },
        { title: 'Final teeth and review', text: 'Final crowns, bridges or implant teeth are fitted, followed by bite checks, a night guard if needed and regular reviews.' },
      ],
      note: 'Most full mouth cases take several months from start to finish. Your plan shows the timeline for your case.',
    },
    {
      id: 'technology',
      heading: 'Technology that makes it predictable',
      bullets: [
        '3D imaging (CBCT) to measure bone and plan implant positions',
        'Guided implant surgery for accurate, minimally invasive placement',
        'In-house CAD-CAM design for precise crowns and bridges',
        '20x microscope for saving teeth that can be saved',
      ],
    },
    {
      id: 'case-study',
      heading: 'Case study',
      paragraphs: [
        'Treated full mouth cases, shared with written patient consent, are shown in our smile gallery. Ask at your consultation to see cases similar to yours.',
      ],
    },
    {
      id: 'cost-factors',
      heading: 'What decides the cost',
      bullets: [
        'How many teeth need treatment and how many implants are required',
        'Whether bone grafting or sinus lifts are needed',
        'Fixed teeth versus implant supported dentures',
        'Materials chosen for the final teeth, such as zirconia or ceramic',
      ],
      note: 'You receive a written, staged estimate after diagnosis. Payment can be split across stages.',
    },
  ],
  related: [
    { label: 'What Is Full Mouth Rehabilitation?', href: '/blog/what-is-full-mouth-rehabilitation' },
    { label: 'Implants or Dentures for a Full Mouth?', href: '/blog/implants-or-dentures-for-a-full-mouth' },
    { label: 'Dental Implants', href: '/services/implants' },
    { label: 'CAD-CAM Crowns', href: '/services/cad-cam' },
    { label: 'Implant Cost Guide', href: '/dental-implant-cost-delhi' },
  ],
};
