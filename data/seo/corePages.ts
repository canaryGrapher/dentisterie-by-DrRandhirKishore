import { PageSeo } from './types';

/** Home, flagship and existing treatment pages. Source: Dentisterie_Sitemap.xlsx */
export const CORE_PAGES = {
  home: {
    path: '/',
    name: 'Home',
    title: 'Dentist in Greater Kailash 1 (GK 1), New Delhi | Dentisterie',
    description:
      'Premium dental clinic in Greater Kailash 1, New Delhi. Smile design, full mouth rehabilitation, implants and microscopic root canals by Dr. Randhir Kishore.',
    h1: 'Premium Dental Care in Greater Kailash 1 (GK 1), New Delhi',
    subheading:
      'Smile design, full mouth rehabilitation, implants and care for international patients, by Dr. Randhir Kishore',
    primaryKeyword: 'dentist in greater kailash 1',
    secondaryKeywords: ['dentist in gk 1', 'dentist near me gk 1', 'premium dental clinic in greater kailash 1'],
    priority: 1,
  },
  smileDesign: {
    path: '/services/smile-design',
    name: 'Smile Design',
    title: 'Smile Design in Delhi by Dr. Randhir Kishore',
    description:
      'Digital smile design in Delhi. Preview your new smile before treatment, then choose veneers, whitening or aligners. Planned by Dr. Randhir Kishore in GK 1.',
    h1: 'Smile Design in Delhi by Dr. Randhir Kishore',
    subheading: 'See your new smile digitally before treatment begins',
    primaryKeyword: 'smile design delhi',
    secondaryKeywords: ['smile makeover delhi', 'digital smile design', 'porcelain veneers delhi', 'hollywood smile delhi'],
    priority: 0.9,
  },
  fullMouth: {
    path: '/services/full-mouth-rehabilitation',
    name: 'Full Mouth Rehabilitation',
    title: 'Full Mouth Rehabilitation in Delhi',
    description:
      'Full mouth rehabilitation in Delhi: one staged plan with implants, crowns or implant supported dentures to restore how your teeth look, feel and function.',
    h1: 'Full Mouth Rehabilitation in Delhi',
    subheading: 'One coordinated plan to restore how your teeth look, feel and function',
    primaryKeyword: 'full mouth rehabilitation delhi',
    secondaryKeywords: ['full mouth reconstruction delhi', 'full mouth restoration', 'full mouth dental implants delhi', 'implant supported dentures delhi'],
    priority: 0.9,
  },
  international: {
    path: '/international-patients',
    name: 'International Patients',
    title: 'Dental Tourism in Delhi for NRIs and International Patients',
    description:
      'Planning dental treatment in India? Consult online, get a written plan and estimate, then visit our GK 1, Delhi clinic for smile design or full mouth care.',
    h1: 'Dental Treatment in Delhi for NRIs and International Patients',
    subheading: 'Expert smile design and full mouth care, planned before you travel',
    primaryKeyword: 'dental tourism delhi',
    secondaryKeywords: ['nri dental treatment india', 'dental treatment in india for foreigners', 'dental treatment cost in india', 'online dental consultation india'],
    priority: 0.9,
  },
  rct: {
    path: '/services/rct',
    name: 'Root Canal Treatment',
    title: 'Root Canal Treatment in Greater Kailash 1 (GK 1)',
    description:
      'Microscopic root canal treatment in GK 1, New Delhi. 20x magnification for comfortable, precise care, plus retreatment of failed root canals.',
    h1: 'Root Canal Treatment in Greater Kailash 1 (GK 1)',
    subheading: 'Microscopic precision at 20x for comfortable care',
    primaryKeyword: 'root canal treatment gk 1',
    secondaryKeywords: ['root canal delhi', 'microscopic root canal delhi', 'rct greater kailash'],
    priority: 0.8,
  },
  implants: {
    path: '/services/implants',
    name: 'Dental Implants',
    title: 'Dental Implants in Greater Kailash 1 (GK 1)',
    description:
      'Dental implants in Greater Kailash 1, New Delhi, planned with 3D imaging and surgical guides. Learn the steps, cost factors and how long implants last.',
    h1: 'Dental Implants in Greater Kailash 1 (GK 1)',
    subheading: 'Planned with 3D imaging and surgical guides',
    primaryKeyword: 'dental implants greater kailash',
    secondaryKeywords: ['dental implants delhi', 'implant dentist gk 1', 'single tooth implant delhi'],
    priority: 0.8,
  },
  cosmetic: {
    path: '/services/cosmetic',
    name: 'Cosmetic Dentistry',
    title: 'Cosmetic Dentistry in Greater Kailash 1 (GK 1)',
    description:
      'Cosmetic dentistry in GK 1, New Delhi. Compare veneers, whitening, clear aligners and full smile design, and find the option that suits your smile.',
    h1: 'Cosmetic Dentistry in Greater Kailash 1 (GK 1)',
    subheading: 'Choose between veneers, whitening, aligners and smile design',
    primaryKeyword: 'cosmetic dentist gk 1',
    secondaryKeywords: ['cosmetic dentistry delhi', 'teeth beautification delhi'],
    priority: 0.7,
  },
  invisalign: {
    path: '/services/invisalign',
    name: 'Invisalign and Aligners',
    title: 'Invisalign and Clear Aligners in Greater Kailash 1 (GK 1)',
    description:
      'Clear aligners and Invisalign in GK 1, New Delhi. Discreet teeth straightening for adults, planned digitally. Who suits aligners, how long it takes, retainers.',
    h1: 'Invisalign and Clear Aligners in Greater Kailash 1 (GK 1)',
    subheading: 'Discreet teeth straightening, planned digitally',
    primaryKeyword: 'clear aligners gk 1',
    secondaryKeywords: ['invisalign gk 1', 'invisalign delhi', 'teeth straightening adults delhi'],
    priority: 0.7,
  },
  whitening: {
    path: '/services/whitening',
    name: 'Teeth Whitening',
    title: 'Teeth Whitening in Greater Kailash 1 (GK 1)',
    description:
      'Professional teeth whitening in GK 1, New Delhi, with care for enamel. What we offer, how we manage sensitivity and how to keep your results.',
    h1: 'Teeth Whitening in Greater Kailash 1 (GK 1)',
    subheading: 'Professional whitening with care for enamel',
    primaryKeyword: 'teeth whitening gk 1',
    secondaryKeywords: ['teeth whitening delhi', 'professional teeth whitening', 'teeth whitening cost delhi'],
    priority: 0.7,
  },
  cadCam: {
    path: '/services/cad-cam',
    name: 'CAD-CAM Crowns',
    title: 'CAD-CAM Crowns in Greater Kailash 1 (GK 1)',
    description:
      'CAD-CAM crowns in Delhi, digitally designed for a precise fit. Crown vs cap explained, zirconia and ceramic options, and the treatment timeline.',
    h1: 'CAD-CAM Crowns in Greater Kailash 1 (GK 1)',
    subheading: 'Digitally designed crowns that fit precisely',
    primaryKeyword: 'cad cam crowns delhi',
    secondaryKeywords: ['dental crowns gk 1', 'zirconia crowns delhi', 'tooth cap delhi'],
    priority: 0.7,
  },
} satisfies Record<string, PageSeo>;
