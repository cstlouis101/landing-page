import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Livos Natural Oils — Premium Natural Wood Finishes',
    template: '%s | Livos Natural Oils',
  },
  description:
    'Livos penetrating oils offer a superior, eco-conscious alternative to conventional wood finishes. 100% natural, non-toxic, and trusted by professionals for over 45 years.',
  keywords: [
    'natural wood oil',
    'penetrating oil',
    'eco-friendly wood finish',
    'non-toxic wood sealer',
    'food-safe wood oil',
    'hardwood floor oil',
    'exterior deck oil',
    'Livos',
    'Kunos',
    'wood stain',
    'natural finish',
    'plant-based coating',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://livos.com',
    siteName: 'Livos Natural Oils',
    title: 'Livos Natural Oils — Premium Natural Wood Finishes',
    description:
      'Natural. Durable. Beautiful. Livos penetrating oils protect wood from within — eco-friendly, food-safe, and trusted by professionals worldwide.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Livos Natural Wood Oil — Beautiful natural wood finish',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Livos Natural Oils — Premium Natural Wood Finishes',
    description:
      'Natural. Durable. Beautiful. Livos penetrating oils protect wood from within — eco-friendly, food-safe, and trusted by professionals worldwide.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
