import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { CLINIC_INFO } from '@/data/clinic';
import { PAGES } from '@/data/seo';
import { DEFAULT_OG_IMAGE, GEO, SITE_URL } from '@/lib/site';
import { clinicSchema, websiteSchema } from '@/lib/seo/schema';
import JsonLd from '@/components/seo/JsonLd';
import Analytics from '@/components/Analytics';
import { Analytics as VercelAnalytics } from "@vercel/analytics/next"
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

const home = PAGES.home;
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: home.title,
    template: `%s | ${CLINIC_INFO.name}`,
  },
  description: home.description,
  applicationName: CLINIC_INFO.name,
  authors: [{ name: CLINIC_INFO.doctorName, url: `${SITE_URL}/dr-randhir-kishore` }],
  creator: CLINIC_INFO.doctorName,
  publisher: CLINIC_INFO.name,
  category: 'Healthcare',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: CLINIC_INFO.name,
    title: home.title,
    description: home.description,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: home.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: home.title,
    description: home.description,
    images: [DEFAULT_OG_IMAGE],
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
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  icons: {
    icon: [
      { url: '/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicons/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicons/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/favicons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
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
    'geo.placename': 'Greater Kailash 1, New Delhi',
    'geo.position': `${GEO.latitude};${GEO.longitude}`,
    ICBM: `${GEO.latitude}, ${GEO.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PXJQWN5L"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
          }}
        />
      </head>
      <body className={`${plusJakarta.variable} ${cormorant.variable} font-sans`}>
        <FaviconLinks />
        <JsonLd data={[clinicSchema(), websiteSchema()]} />
        <Analytics />
        <VercelAnalytics />
        <TawkTo />
        {children}
      </body>
    </html>
  );
}

