import { PageSeo } from './types';

/** Local, trust and support pages. Source: Dentisterie_Sitemap.xlsx */
export const SUPPORT_PAGES = {
  dentistGk1: {
    path: '/dentist-in-greater-kailash-1',
    name: 'Dentist in GK-1',
    title: 'Dentist in Greater Kailash 1 (GK 1), New Delhi',
    description:
      'Looking for a dentist in Greater Kailash 1? Dentisterie at S-182, GK-1 offers implants, root canals, smile design and more. Open daily, 10 AM to 7 PM.',
    h1: 'Dentist in Greater Kailash 1 (GK 1), New Delhi',
    subheading: 'Premium dental care at S-182, Greater Kailash-1',
    primaryKeyword: 'dentist in greater kailash 1',
    secondaryKeywords: ['dentist in gk 1', 'dentist in greater kailash 1 new delhi', 'premium dental clinic in greater kailash 1'],
    priority: 0.8,
  },
  dentistGk2: {
    path: '/dentist-near-gk-2',
    name: 'Dentist near GK-2',
    title: 'Dentist Near GK-2 and CR Park',
    description:
      'A dentist near GK-2 and Chittaranjan Park. Directions, parking and hours for Dentisterie in Greater Kailash 1, a short drive from GK-2 and CR Park.',
    h1: 'Dentist Near GK-2 and CR Park',
    subheading: 'Directions, parking and hours from nearby neighbourhoods',
    primaryKeyword: 'dentist near me gk 2',
    secondaryKeywords: ['dentist gk 2', 'dentist chittaranjan park', 'dental clinic near gk 2'],
    priority: 0.7,
  },
  emergency: {
    path: '/emergency-dentist-gk-1',
    name: 'Emergency Dentist',
    title: 'Emergency Dentist in Greater Kailash 1 (GK 1)',
    description:
      'Tooth pain, a broken tooth or swelling? Call Dentisterie in GK 1, New Delhi. First steps to take now, our hours and how to get seen quickly.',
    h1: 'Emergency Dentist in Greater Kailash 1 (GK 1)',
    subheading: 'Tooth pain or damage? Call us',
    primaryKeyword: 'emergency dentist gk 1',
    secondaryKeywords: ['tooth pain dentist near me', 'dental emergency delhi', 'toothache dentist gk 1'],
    priority: 0.7,
  },
  doctor: {
    path: '/dr-randhir-kishore',
    name: 'Dr. Randhir Kishore',
    title: 'Dr. Randhir Kishore, Implantologist and Dentist in GK 1',
    description:
      'Dr. Randhir Kishore: 17+ years of experience, MS in Implantology (Italy) and microscopic endodontics. Founder of Dentisterie, Greater Kailash 1, New Delhi.',
    h1: 'Dr. Randhir Kishore',
    subheading: '17+ years of experience, MS in Implantology (Italy), microscopic endodontics',
    primaryKeyword: 'dr randhir kishore',
    secondaryKeywords: ['dr randhir kishore dentist gk 1', 'implantologist delhi', 'microscopic dentist delhi'],
    priority: 0.8,
  },
  faq: {
    path: '/faq',
    name: 'FAQs',
    title: 'Dental FAQs: Pain, Cost, Time and Care',
    description:
      'Clear answers to common dental questions: is a root canal painful, how long implants last, veneers vs aligners, and dental treatment in India for NRIs.',
    h1: 'Dental FAQs',
    subheading: 'Clear answers on pain, cost, time and care',
    primaryKeyword: 'dental faqs',
    secondaryKeywords: ['is root canal painful', 'how long do dental implants last', 'veneers vs aligners', 'is dental tourism in india safe'],
    priority: 0.6,
  },
  blog: {
    path: '/blog',
    name: 'Blog',
    title: 'Dental Blog Delhi: Care Explained by Dr. Kishore',
    description:
      'Dental care explained by Dr. Randhir Kishore: smile design, full mouth rehabilitation, implants, root canals and planning dental treatment in India.',
    h1: 'Dentisterie Blog',
    subheading: 'Dental care explained by Dr. Kishore',
    primaryKeyword: 'dental blog delhi',
    secondaryKeywords: ['dental tips delhi', 'smile design tips', 'dental tourism india guide'],
    priority: 0.6,
  },
  gallery: {
    path: '/smile-gallery',
    name: 'Smile Gallery',
    title: 'Smile Makeover Before and After, Delhi',
    description:
      'Real smile makeover, veneer and full mouth rehabilitation results from Dentisterie, Greater Kailash 1, New Delhi. Shared with written patient consent.',
    h1: 'Smile Gallery',
    subheading: 'Real results, shared with patient consent',
    primaryKeyword: 'smile makeover before and after delhi',
    secondaryKeywords: ['veneers before and after', 'smile design results', 'full mouth rehabilitation before and after'],
    priority: 0.6,
  },
  implantCost: {
    path: '/dental-implant-cost-delhi',
    name: 'Implant Cost Guide',
    title: 'Dental Implant Cost in Delhi: What Decides the Price',
    description:
      'What decides dental implant cost in Delhi: implant system, bone grafting, crown material and number of teeth. What is included and what to ask.',
    h1: 'Dental Implant Cost in Delhi',
    subheading: 'What decides the price and what to ask',
    primaryKeyword: 'dental implant cost delhi',
    secondaryKeywords: ['implant cost gk 1', 'single tooth implant cost delhi', 'full mouth implants cost'],
    priority: 0.7,
  },
} satisfies Record<string, PageSeo>;
