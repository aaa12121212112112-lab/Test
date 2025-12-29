// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/react"

const inter = Inter({ subsets: ['latin'] });

// ✅ In-Depth SEO: Comprehensive metadata for search engines
export const metadata: Metadata = {
  title: {
    default: 'SITA TEXTILES | Premium Non Woven Fabric Manufacturer in India',
    template: '%s | SITA TEXTILES'
  },
  description: 'SITA TEXTILES is a leading Bhiwani-based manufacturer of premium quality non-woven fabric & carry bags. ISO-certified, Make in India. Supplier of PPE, medical, hygiene & packaging fabrics.',
  keywords: [
    'Non Woven Fabric Manufacturer',
    'PP Spunbond Fabric',
    'Medical Non Woven Fabric',
    'PPE Coverall Fabric',
    'Carry Bag Fabric Bhiwani',
    'Make in India Non Woven',
    'SITA TEXTILES Haryana'
  ].join(', '),
  authors: [{ name: 'Vishal Kaushik', url: 'https://sitatextiles.com' }],
  creator: 'SITA TEXTILES',
  publisher: 'SITA TEXTILES',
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
  // ✅ SEO: Open Graph for social sharing
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://sitatextiles.com',
    title: 'SITA TEXTILES | Premium Non Woven Fabric Manufacturer',
    description: 'Leading manufacturer of premium quality non woven fabric and carry bags in Bhiwani, Haryana.',
    siteName: 'SITA TEXTILES',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SITA TEXTILES - Non Woven Fabric',
      },
    ],
  },
  // ✅ SEO: Twitter Cards
  twitter: {
    card: 'summary_large_image',
    title: 'SITA TEXTILES | Premium Non Woven Fabric Manufacturer',
    description: 'Leading manufacturer of premium quality non woven fabric and carry bags.',
    images: ['/og-image.png'],
    creator: '@sitatextiles',
  },
  // ✅ SEO: Canonical URL & Verification (add your verification codes later)
  alternates: {
    canonical: 'https://sitatextiles.com',
  },
  // verification: {
  //   google: 'your-google-verification-code',
  //   yandex: 'your-yandex-verification-code',
  //   yahoo: 'your-yahoo-verification-code',
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* ✅ SEO: JSON-LD Structured Data for Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ManufacturingBusiness",
              "name": "SITA TEXTILES",
              "description": "A leading manufacturer of premium quality non woven fabric and carry bags.",
              "url": "https://sitatextiles.com",
              "logo": "https://sitatextiles.com/logo.png",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Plot no. 155, sector 26, Industrial Area",
                "addressLocality": "Bhiwani",
                "postalCode": "127021",
                "addressRegion": "Haryana",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "28.7933",
                "longitude": "76.1394"
              },
              "telephone": "+91-8901212113",
              "openingHours": "Mo-Fr 09:00-18:00",
              "priceRange": "₹₹",
              "sameAs": [
                "https://www.facebook.com/sitatextiles",
                "https://www.linkedin.com/company/sita-textiles"
              ]
            })
          }}
        />
      </head>
      <body className={`${inter.className} bg-white text-gray-900 antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}