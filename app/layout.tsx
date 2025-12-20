import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { CLINIC_INFO } from '@/data/clinic';
import { SERVICES } from '@/data/services';
import Analytics from '@/components/Analytics';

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

export const metadata: Metadata = {
  title: `${CLINIC_INFO.name} | Premium Dental Clinic in Greater Kailash-1, New Delhi by Dr. Randhir Kishore`,
  description: `Premium dental care in Greater Kailash-1, New Delhi by reputed dentist Dr. Randhir Kishore. Expert services: ${serviceNames}. Microscopic dentistry, dental implants, smile design, root canal treatment, cosmetic dentistry, and more. Book your appointment today.`,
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
  ].join(', '),
  authors: [{ name: CLINIC_INFO.doctorName }],
  creator: CLINIC_INFO.doctorName,
  publisher: CLINIC_INFO.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://dentisterie.in',
    siteName: CLINIC_INFO.name,
    title: `${CLINIC_INFO.name} | Premium Dental Clinic in Greater Kailash-1, New Delhi`,
    description: `Expert dental care by Dr. Randhir Kishore in Greater Kailash-1, New Delhi. Microscopic dentistry, implants, smile design, and more.`,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: `${CLINIC_INFO.name} - Premium Dental Clinic`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CLINIC_INFO.name} | Premium Dental Clinic in Greater Kailash-1`,
    description: `Expert dental care by Dr. Randhir Kishore. Microscopic dentistry, implants, smile design, and more.`,
    images: ['https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop'],
  },
  alternates: {
    canonical: 'https://dentisterie.in',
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakarta.variable} ${cormorant.variable} font-sans`}>
        <Analytics />
        {children}
      </body>
    </html>
  );
}

