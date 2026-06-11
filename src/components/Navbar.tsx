import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LUXURY_EASE } from '../lib/motion';
import { NAV_LINKS } from '../content/brandContent';

const linkClassName =
  'relative font-body text-[12px] xl:text-[13px] text-platinum/70 tracking-wide transition-colors duration-500 hover:text-gold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 hover:after:w-full';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const closeMobile = () => setIsMobileOpen(false);
  const isElevated = isScrolled || isMobileOpen;

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
    >
      <nav
        className={`transition-all duration-[400ms] ease-out ${
          isElevated
            ? 'border-b border-[#C8A45D]/35 bg-[#0B1F3A]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 md:px-10 lg:px-12">
          <a href="#home" className="group flex min-w-0 items-center gap-3" onClick={closeMobile}>
            <img
              src="/images/logo.png"
              alt="Smart Infra Realty Pvt. Ltd."
              className="h-9 w-auto shrink-0 object-contain transition-opacity duration-500 group-hover:opacity-80 md:h-10"
            />
            <span className="font-display hidden text-base font-medium tracking-wide text-ivory sm:block md:text-lg">
              Smart Infra Realty
            </span>
          </a>

          <div className="hidden items-center gap-5 xl:flex xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className={linkClassName}>
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center text-ivory/70 transition-colors duration-500 hover:text-gold xl:hidden"
            onClick={() => setIsMobileOpen((open) => !open)}
          >
            {isMobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="border-t border-[#C8A45D]/20 bg-[#0B1F3A]/95 backdrop-blur-md xl:hidden"
            >
              <div className="mx-auto max-w-7xl px-6 py-6">
                <div className="flex flex-col">
                  {NAV_LINKS.map((link, i) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2, delay: i * 0.03 }}
                      className="font-body border-b border-ivory/5 py-4 text-sm text-platinum/70 transition-colors duration-500 hover:text-gold"
                      onClick={closeMobile}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
