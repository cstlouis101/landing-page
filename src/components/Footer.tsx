import Link from 'next/link';
import { Instagram, Facebook, Youtube, Mail } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'All Products', href: '/shop' },
    { label: 'Interior Oils', href: '/shop?cat=interior' },
    { label: 'Exterior Oils', href: '/shop?cat=exterior' },
    { label: 'Maintenance', href: '/shop?cat=maintenance' },
    { label: 'Accessories', href: '/shop?cat=accessories' },
  ],
  Learn: [
    { label: 'How-To Videos', href: '/how-to' },
    { label: 'Coverage Calculator', href: '/calculator' },
    { label: 'Care & Maintenance', href: '/care-maintenance' },
    { label: 'Inspiration Gallery', href: '/inspiration' },
  ],
  'Market Info': [
    { label: 'For Retailers', href: '/market/retailers' },
    { label: 'For DIY', href: '/market/diy' },
    { label: 'For Contractors', href: '/market/contractors' },
    { label: 'For Architects', href: '/market/architects' },
    { label: 'For Government', href: '/market/government' },
  ],
  Company: [
    { label: 'Affiliate Program', href: '/affiliate' },
    { label: 'Contact Us', href: 'mailto:info@livos.com' },
    { label: 'Contractors', href: 'mailto:contractors@livos.com' },
    { label: 'Shop on Livos.com', href: 'https://livos.com' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-bg-2 border-t border-gold/10">
      {/* Newsletter */}
      <div className="border-b border-gold/10 py-14 px-6 md:px-16">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-[10px] tracking-widest2 uppercase text-gold mb-3 font-sans">
            Stay Connected
          </p>
          <h3
            className="text-3xl md:text-4xl font-serif font-light text-cream mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Natural beauty, delivered to your inbox.
          </h3>
          <form className="flex flex-col sm:flex-row gap-0">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 text-sm"
            />
            <button type="submit" className="btn-gold whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <span
              className="text-2xl font-serif font-light tracking-widest text-cream block mb-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              LIVOS
            </span>
            <p className="text-[11px] text-cream/40 leading-relaxed mb-6 max-w-xs">
              Natural penetrating oils trusted by professionals and homeowners for over 45 years.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/livos_natural" target="_blank" rel="noopener noreferrer"
                className="text-cream/30 hover:text-gold transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com/livos" target="_blank" rel="noopener noreferrer"
                className="text-cream/30 hover:text-gold transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://youtube.com/@livos" target="_blank" rel="noopener noreferrer"
                className="text-cream/30 hover:text-gold transition-colors">
                <Youtube size={16} />
              </a>
              <a href="mailto:info@livos.com"
                className="text-cream/30 hover:text-gold transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-[9px] tracking-widest2 uppercase text-gold mb-5 font-sans">
                {section}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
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
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/10 py-6 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-cream/25 tracking-wide">
            © {new Date().getFullYear()} Livos Natural Oils. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Accessibility'].map((t) => (
              <Link key={t} href="#" className="text-[10px] text-cream/25 hover:text-gold transition-colors">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
