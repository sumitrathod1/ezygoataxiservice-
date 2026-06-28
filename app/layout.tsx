import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const SITE_URL = 'https://www.ezygoataxiservices.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'EzyGoa Taxi Services – Best City Tours and Taxi Services in Goa',
    template: '%s | EzyGoa Taxi Services',
  },
  description:
    'EzyGoa Taxi Services offers reliable, affordable taxi rides and city tours across Goa. Airport transfers, railway pickups, sightseeing tours, and point-to-point rides available 24×7.',
  keywords: [
    'taxi services in Goa',
    'Goa airport taxi',
    'Mopa airport transfer',
    'Dabolim airport taxi',
    'Goa sightseeing cab',
    'Goa tour packages',
    'taxi Mapusa',
    'cab Goa',
    'Innova Crysta Goa',
  ],
  authors: [{ name: 'EzyGoa Taxi Services' }],
  creator: 'EzyGoa Taxi Services',
  publisher: 'EzyGoa Taxi Services',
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'EzyGoa Taxi Services',
    title: 'EzyGoa Taxi Services – Best City Tours and Taxi Services in Goa',
    description:
      'Reliable, affordable taxi services in Goa. Airport transfers, sightseeing tours, railway pickups — 24×7 service. Book via WhatsApp instantly.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'EzyGoa Taxi Services – Goa Taxi and Tour Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EzyGoa Taxi Services – Best City Tours and Taxi Services in Goa',
    description:
      'Reliable, affordable taxi services in Goa. Airport transfers, sightseeing tours, railway pickups — 24×7.',
    images: ['/images/og-image.jpg'],
  },
  verification: {
    google: '',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#1a3c6e" />
        <meta name="geo.region" content="IN-GA" />
        <meta name="geo.placename" content="Mapusa, Goa, India" />
        <meta name="geo.position" content="15.5957;73.8091" />
        <meta name="ICBM" content="15.5957, 73.8091" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
