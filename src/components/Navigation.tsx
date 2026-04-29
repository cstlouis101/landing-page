'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Work', href: '/work' },
  { label: 'Story', href: '/story' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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
          <Link href="/" className="group">
            <div className="flex flex-col leading-none">
              <span
                className="text-xl font-serif font-light tracking-[0.18em] text-cream uppercase"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                McWhinnie
              </span>
              <span className="text-[8px] tracking-widest2 text-gold uppercase font-sans mt-0.5">
                Custom Builders
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[11px] tracking-widest uppercase font-sans transition-colors duration-300 hover-underline ${
                  pathname === link.href ? 'text-gold' : 'text-cream/60 hover:text-cream'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/contact"
              className="hidden md:inline-flex btn-outline text-[10px] py-2.5 px-6"
            >
              Start a Conversation
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-cream/70 hover:text-gold transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg flex flex-col"
          >
            <div className="flex justify-between items-center px-6 h-20 border-b border-gold/10">
              <div className="flex flex-col leading-none">
                <span
                  className="text-xl font-serif font-light tracking-[0.18em] text-cream uppercase"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  McWhinnie
                </span>
                <span className="text-[8px] tracking-widest2 text-gold uppercase font-sans mt-0.5">
                  Custom Builders
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-cream/70 hover:text-gold transition-colors"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-12 flex flex-col justify-between">
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block py-5 text-4xl font-serif font-light text-cream border-b border-gold/10 hover:text-gold transition-colors"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="pt-10">
                <p className="text-[10px] tracking-widest uppercase text-cream/30 font-sans mb-4">
                  MetroWest & Greater Boston
                </p>
                <Link href="/contact" className="btn-outline w-full justify-center">
                  Start a Conversation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
