import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';

const pages = [
  { label: 'Work', href: '/work' },
  { label: 'Story', href: '/story' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
];

const services = [
  { label: 'Custom Kitchens', href: '/work' },
  { label: 'Architectural Millwork', href: '/work' },
  { label: 'Whole-Home Renovations', href: '/work' },
  { label: 'Additions & Expansions', href: '/work' },
  { label: 'Premium Finish Work', href: '/work' },
];

const geography = [
  'Medway', 'Medfield', 'Westwood', 'Wellesley',
  'Dover', 'Needham', 'Newton', 'Brookline',
];

export default function Footer() {
  return (
    <footer className="bg-bg-2 border-t border-gold/10">
      <div className="py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          <div className="lg:col-span-1">
            <div className="flex flex-col leading-none mb-6">
              <span
                className="text-2xl font-serif font-light tracking-[0.18em] text-cream uppercase"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                McWhinnie
              </span>
              <span className="text-[8px] tracking-widest2 text-gold uppercase font-sans mt-1">
                Custom Builders
              </span>
            </div>
            <p className="text-[11px] text-cream/40 leading-relaxed mb-6 max-w-xs">
              MetroWest&rsquo;s premier renovation builder — for homeowners who will not accept ordinary.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:joey@mcwhinniecustombuilders.com"
                className="flex items-center gap-2 text-[11px] text-cream/40 hover:text-gold transition-colors"
              >
                <Mail size={13} />
                joey@mcwhinniecustombuilders.com
              </a>
              <a
                href="tel:+15085550100"
                className="flex items-center gap-2 text-[11px] text-cream/40 hover:text-gold transition-colors"
              >
                <Phone size={13} />
                (508) 555-0100
              </a>
            </div>
          </div>

          <div>
            <p className="text-[9px] tracking-widest2 uppercase text-gold mb-6 font-sans">
              Pages
            </p>
            <ul className="space-y-3">
              {pages.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[11px] text-cream/40 hover:text-gold transition-colors tracking-wide hover-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[9px] tracking-widest2 uppercase text-gold mb-6 font-sans">
              Services
            </p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="text-[11px] text-cream/40 hover:text-gold transition-colors tracking-wide hover-underline"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[9px] tracking-widest2 uppercase text-gold mb-6 font-sans">
              Service Area
            </p>
            <ul className="space-y-3">
              {geography.map((town) => (
                <li key={town}>
                  <span className="text-[11px] text-cream/40 tracking-wide">{town}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/10 py-6 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-cream/25 tracking-wide">
            © {new Date().getFullYear()} McWhinnie Custom Builders. Medway, MA. All rights reserved.
          </p>
          <p className="text-[10px] text-cream/20 tracking-wide">
            Unrestricted Construction Supervisor License &middot; Union-Trained Crew
          </p>
        </div>
      </div>
    </footer>
  );
}
