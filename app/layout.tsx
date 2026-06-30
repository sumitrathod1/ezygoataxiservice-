import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const GTM_ID = 'GTM-5QLP2X74';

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
    google: '2g_GKeyZZ-hLZig70YSs9Mx9QJGORzaUi65kbKZ-Gbo',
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
        {/* GTM noscript — must be first child of <body> */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
      {/* GTM script — afterInteractive fires after hydration, non-blocking */}
      <Script id="gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
    </html>
  );
}
