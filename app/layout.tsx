import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { CLINIC_INFO } from '@/data/clinic';
import { SERVICES } from '@/data/services';
import Analytics from '@/components/Analytics';
import { Analytics as VercelAnalytics } from "@vercel/analytics/next"
import StructuredData from '@/components/StructuredData';
import FaviconLinks from '@/components/FaviconLinks';
import TawkTo from '@/components/TawkTo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const serviceNames = SERVICES.map(s => s.title).join(', ');
const siteUrl = 'https://dentisterie.co.in';
const ogImageUrl = 'https://ik.imagekit.io/dentisterie/Main%20Website/Dr.%20Randhir%20Kishore';

// Enhanced description based on hero section
const ogDescription = `The Art of Precision - Where world-class science meets the hospitality of a boutique sanctuary. Premium dental care in Greater Kailash-1, New Delhi by Dr. Randhir Kishore. Experience microscopic dentistry, dental implants, smile design, and more. Crafted for the discerning.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${CLINIC_INFO.name} | Premium Dental Clinic in Greater Kailash-1, New Delhi by Dr. Randhir Kishore`,
    template: `%s | ${CLINIC_INFO.name}`,
  },
  description: ogDescription,
  keywords: [
    'dental clinic Greater Kailash',
    'dentist Greater Kailash-1',
    'Dr. Randhir Kishore',
    'dental clinic New Delhi',
    'microscopic dentistry',
    'dental implants Greater Kailash',
    'root canal treatment',
    'smile design',
    'cosmetic dentistry',
    'teeth whitening',
    'Invisalign',
    'CAD-CAM crowns',
    'dental clinic GK-1',
    'best dentist New Delhi',
    'premium dental care',
    'esthetic dentistry',
    'dental veneers',
    'teeth alignment',
    'dental restoration',
    'boutique dental clinic',
    'new delhi',
    'delhi',
    'rct',
    'tooth extraction',
    'tooth replacement',
    'tooth whitening',
    'tooth bleaching',
    'tooth whitening',
    'tooth polishing',
    'tooth cleaning',
    'tooth descaling',
    'tooth scaling',
    'dental implants',
    'randhir kishore',
    'randhir kishore dentist',
  ].join(', '),
  authors: [{ name: CLINIC_INFO.doctorName, url: siteUrl }],
  creator: CLINIC_INFO.doctorName,
  publisher: CLINIC_INFO.name,
  category: 'Healthcare',
  classification: 'Dental Clinic',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: CLINIC_INFO.name,
    title: `${CLINIC_INFO.name} | The Art of Precision - Premium Dental Clinic in Greater Kailash-1`,
    description: ogDescription,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: `${CLINIC_INFO.name} - Premium Dental Clinic by ${CLINIC_INFO.doctorName} in Greater Kailash-1, New Delhi`,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CLINIC_INFO.name} | The Art of Precision - Premium Dental Clinic`,
    description: ogDescription,
    images: [ogImageUrl],
    creator: `@${CLINIC_INFO.name.replace(/\s+/g, '')}`,
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  icons: {
    icon: [
      { url: '/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicons/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicons/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/favicons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicons/favicon.ico',
  },
  manifest: '/favicons/site.webmanifest',
  appleWebApp: {
    title: CLINIC_INFO.name,
    capable: true,
    statusBarStyle: 'default',
  },
  other: {
    'geo.region': 'IN-DL',
    'geo.placename': 'New Delhi',
    'geo.position': '28.5355;77.2190',
    'ICBM': '28.5355, 77.2190',
    'contact': CLINIC_INFO.contact.phone,
    'business:contact_data:street_address': CLINIC_INFO.location.fullAddress,
    'business:contact_data:locality': CLINIC_INFO.location.area,
    'business:contact_data:region': CLINIC_INFO.location.city,
    'business:contact_data:postal_code': '110048',
    'business:contact_data:country_name': 'India',
    'business:contact_data:phone_number': CLINIC_INFO.contact.phone,
    'business:contact_data:email': CLINIC_INFO.contact.email,
    'business:contact_data:website': siteUrl,
    'business:hours': CLINIC_INFO.hours.full,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakarta.variable} ${cormorant.variable} font-sans`}>
        <FaviconLinks />
        <StructuredData />
        <Analytics />
        <VercelAnalytics />
        <TawkTo />
        {children}
      </body>
    </html>
  );
}

