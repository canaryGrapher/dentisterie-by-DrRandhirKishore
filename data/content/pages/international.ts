import { PageContent } from '../types';

export const INTERNATIONAL_CONTENT: PageContent = {
  intro:
    'NRIs and international patients come to Dentisterie in Greater Kailash 1, New Delhi, mainly for smile design, full mouth rehabilitation and dental implants. You consult online first, receive a written plan and estimate, then travel knowing how many days you need and what each stage involves.',
  sections: [
    {
      id: 'process',
      heading: 'How it works: four steps',
      steps: [
        { title: 'Share your records', text: 'Send recent X-rays or a 3D scan, smile photos and a short note about your goals using the remote consultation form or WhatsApp.' },
        { title: 'Video consultation', text: 'Dr. Randhir Kishore reviews your records and talks you through the options, what is realistic and how many visits each route needs.' },
        { title: 'Written plan and estimate', text: 'You receive a treatment plan with a stage-by-stage estimate and the number of days to allow in Delhi for each trip.' },
        { title: 'Treatment in Delhi', text: 'We schedule appointments around your travel dates, complete the key stages while you are here and follow up remotely after you return.' },
      ],
    },
    {
      id: 'cost',
      heading: 'Treatment cost and what is included',
      paragraphs: [
        'Many patients from the UK, USA, Canada, Australia and the Gulf find that planned treatment in India costs considerably less than at home, even after travel. Exact costs depend on your case, so we do not publish a single price that may not apply to you.',
        'Your written estimate lists each item separately so you can compare like with like.',
      ],
      bullets: [
        'Consultation, digital scans and treatment planning',
        'Each procedure, for example implants, grafting, crowns or veneers',
        'Temporary teeth between stages, where needed',
        'Follow-up reviews during your stay and remote follow-up afterwards',
      ],
      note: 'Price ranges for the most requested treatments are shared on request after we review your records.',
    },
    {
      id: 'remote-consultation',
      heading: 'Book a remote consultation',
      paragraphs: [
        'Message us on WhatsApp or use the booking form with your country, the treatment you are interested in and your likely travel dates. Attach X-rays and photos if you have them. We reply with a time for a video consultation.',
      ],
    },
    {
      id: 'travel',
      heading: 'Travel and stay help',
      bullets: [
        'Suggestions for places to stay near Greater Kailash 1 in South Delhi',
        'Help arranging airport transfers (the airport is usually 45 to 60 minutes away)',
        'Appointments planned around your flights and other commitments in India',
        'A clear day-by-day schedule before you travel',
      ],
    },
    {
      id: 'treatments',
      heading: 'Treatments international patients choose',
      cards: [
        { title: 'Smile Design', text: 'Veneers, whitening or aligners planned digitally. Often completed in one trip of about one to two weeks.', href: '/services/smile-design' },
        { title: 'Full Mouth Rehabilitation', text: 'A staged plan for many missing or worn teeth, usually over two planned trips.', href: '/services/full-mouth-rehabilitation' },
        { title: 'Dental Implants', text: 'Single or multiple implants planned with 3D imaging, with the final teeth fitted on a second trip.', href: '/services/implants' },
      ],
    },
    {
      id: 'stories',
      heading: 'Patient stories',
      paragraphs: [
        'Patients travel to us from across India and abroad. Read their reviews on Google, and see treated cases in our smile gallery, shared with written consent.',
      ],
    },
  ],
  related: [
    { label: 'Dental Treatment in India for NRIs', href: '/blog/dental-treatment-in-india-for-nris' },
    { label: 'Is Dental Tourism in India Safe?', href: '/blog/is-dental-tourism-in-india-safe' },
    { label: 'Dental Implant Cost Guide', href: '/dental-implant-cost-delhi' },
    { label: 'About Dr. Randhir Kishore', href: '/dr-randhir-kishore' },
    { label: 'Smile Gallery', href: '/smile-gallery' },
  ],
};
