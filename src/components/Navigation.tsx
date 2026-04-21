'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  {
    label: 'Shop',
    href: '/shop',
    sub: [
      { label: 'All Products', href: '/shop' },
      { label: 'Interior Oils', href: '/shop?cat=interior' },
      { label: 'Exterior Oils', href: '/shop?cat=exterior' },
      { label: 'Maintenance', href: '/shop?cat=maintenance' },
      { label: 'Accessories', href: '/shop?cat=accessories' },
    ],
  },
  {
    label: 'Inspiration',
    href: '/inspiration',
  },
  {
    label: 'Market Info',
    href: '#',
    sub: [
      { label: 'For Retailers', href: '/market/retailers' },
      { label: 'For DIY', href: '/market/diy' },
      { label: 'For Contractors', href: '/market/contractors' },
      { label: 'For Manufacturers', href: '/market/manufacturers' },
      { label: 'For Architects', href: '/market/architects' },
      { label: 'For Government', href: '/market/government' },
    ],
  },
  { label: 'How-To Videos', href: '/how-to' },
  { label: 'Calculator', href: '/calculator' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-bg/95 backdrop-blur-md border-b border-gold/10'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12 h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center gap-2">
              <span
                className="text-2xl font-serif font-light tracking-widest text-cream"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                LIVOS
              </span>
              <span className="hidden md:block w-px h-5 bg-gold/40 mx-1" />
              <span className="hidden md:block text-[9px] tracking-widest2 text-gold uppercase font-sans">
                Natural Oils
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.sub && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-[11px] tracking-widest uppercase font-sans text-cream/70 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                  {link.sub && <ChevronDown size={10} className="opacity-60" />}
                </Link>

                {link.sub && (
                  <AnimatePresence>
                    {activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-4 min-w-[180px] bg-bg-2 border border-gold/10 py-2"
                      >
                        {link.sub.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="block px-5 py-3 text-[10px] tracking-widest uppercase font-sans text-cream/60 hover:text-gold hover:bg-gold/5 transition-colors duration-200"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-5">
            <Link
              href="/shop"
              className="hidden md:inline-flex btn-gold text-[10px] py-2.5 px-5"
            >
              Shop Now
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-cream/70 hover:text-gold transition-colors"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg flex flex-col"
          >
            <div className="flex justify-between items-center px-6 h-20 border-b border-gold/10">
              <span
                className="text-2xl font-serif font-light tracking-widest text-cream"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                LIVOS
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-cream/70 hover:text-gold transition-colors"
              >
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-10 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-4 text-xl font-serif font-light text-cream border-b border-gold/10 hover:text-gold transition-colors"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {link.label}
                  </Link>
                  {link.sub && (
                    <div className="pl-4 mb-2">
                      {link.sub.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2.5 text-[11px] tracking-widest uppercase text-cream/50 hover:text-gold transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-8">
                <Link
                  href="/shop"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold w-full justify-center"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
