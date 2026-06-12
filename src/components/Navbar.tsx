import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import NavPartnersDropdown from './NavPartnersDropdown';
import { LUXURY_EASE } from '../lib/motion';
import { NAV_LINKS } from '../content/brandContent';

const linkClassName =
  'relative font-body text-[11px] text-platinum/70 tracking-wide transition-colors duration-500 hover:text-gold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 hover:after:w-full lg:text-[12px] xl:text-[13px]';

const mainNavLinks = NAV_LINKS.filter((link) => link.label !== 'Contact Us');
const contactNavLink = NAV_LINKS.find((link) => link.label === 'Contact Us');

function resolveNavHref(href: string): string {
  return href.startsWith('#') ? `/${href}` : href;
}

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
            ? 'border-b border-gold/25 bg-brand-bg/92 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 md:px-10 lg:px-12">
          <Link to="/" className="group flex min-w-0 items-center gap-3" onClick={closeMobile}>
            <img
              src="/images/logo.png"
              alt="Smart Infra Realty Pvt. Ltd."
              className="h-9 w-auto shrink-0 object-contain transition-opacity duration-500 group-hover:opacity-80 md:h-10"
            />
            <span className="font-display hidden text-base font-medium tracking-wide text-ivory sm:block md:text-lg">
              Smart Infra Realty
            </span>
          </Link>

          <div className="hidden items-center gap-4 lg:flex lg:gap-5 xl:gap-7">
            {mainNavLinks.map((link) => (
              <Link key={link.label} to={resolveNavHref(link.href)} className={linkClassName}>
                {link.label}
              </Link>
            ))}
            <NavPartnersDropdown />
            {contactNavLink && (
              <Link
                to={resolveNavHref(contactNavLink.href)}
                className={linkClassName}
              >
                {contactNavLink.label}
              </Link>
            )}
          </div>

          <button
            type="button"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center text-ivory/70 transition-colors duration-500 hover:text-gold lg:hidden"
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
              className="border-t border-gold/15 bg-brand-bg/95 backdrop-blur-md lg:hidden"
            >
              <div className="mx-auto max-w-7xl px-6 py-6">
                <div className="flex flex-col">
                  {mainNavLinks.map((link, i) => (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                    >
                      <Link
                        to={resolveNavHref(link.href)}
                        className="font-body block border-b border-ivory/5 py-4 text-sm text-platinum/70 transition-colors duration-500 hover:text-gold"
                        onClick={closeMobile}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.45, delay: mainNavLinks.length * 0.06 }}
                  >
                    <NavPartnersDropdown variant="mobile" onNavigate={closeMobile} />
                  </motion.div>
                  {contactNavLink && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, delay: (mainNavLinks.length + 1) * 0.06 }}
                    >
                      <Link
                        to={resolveNavHref(contactNavLink.href)}
                        className="font-body block border-b border-ivory/5 py-4 text-sm text-platinum/70 transition-colors duration-500 hover:text-gold"
                        onClick={closeMobile}
                      >
                        {contactNavLink.label}
                      </Link>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
