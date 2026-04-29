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
    default: 'McWhinnie Custom Builders — MetroWest Premier Renovation',
    template: '%s | McWhinnie Custom Builders',
  },
  description:
    'MetroWest\'s premier renovation builder. Custom kitchens, architectural millwork, and whole-home renovations for homeowners who will not accept ordinary. Serving MetroWest & Greater Boston.',
  keywords: [
    'custom builder MetroWest',
    'luxury renovation Boston',
    'custom kitchen renovation',
    'architectural millwork',
    'whole home renovation',
    'Medway contractor',
    'Wellesley renovation',
    'Newton custom builder',
    'Nantucket millwork',
    'construction supervisor license',
    'union trained crew',
    'premium renovation Greater Boston',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'McWhinnie Custom Builders',
    title: 'McWhinnie Custom Builders — MetroWest Premier Renovation',
    description:
      'Built for people who refuse to accept ordinary. Thirty years of craft. A handful of projects each year. Every detail yours.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'McWhinnie Custom Builders — Premium Renovation MetroWest',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'McWhinnie Custom Builders — MetroWest Premier Renovation',
    description:
      'Built for people who refuse to accept ordinary. Thirty years of craft. A handful of projects each year. Every detail yours.',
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
