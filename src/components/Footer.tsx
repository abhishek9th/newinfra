import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Linkedin, Instagram, Facebook, Twitter } from 'lucide-react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motion';
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_NAV_LINKS,
  TAGLINE,
} from '../content/brandContent';

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
];

const footerLinkClass =
  'footer-link font-body text-sm text-platinum/75 transition-colors duration-500 hover:text-ivory';

const footerContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const footerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: LUXURY_EASE },
  },
};

export default function Footer() {
  return (
    <footer className="footer-premium">
      <div className="section-divider-metallic relative z-[1]" />

      <motion.div
        className="container-site relative z-[2] py-14 sm:py-16 lg:py-20"
        variants={footerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={LUXURY_VIEWPORT}
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <motion.div variants={footerItemVariants} className="lg:col-span-4 xl:col-span-5">
            <Link to="/" className="inline-block">
              <img
                src="/images/logo.png"
                alt="Smart Infra Realty Pvt. Ltd."
                className="mb-8 h-12 w-auto"
              />
            </Link>
            <p className="font-display mb-3 text-xl text-ivory">Smart Infra Realty</p>
            <p className="font-body mb-10 max-w-xs text-sm leading-relaxed text-platinum/75">
              {TAGLINE}
            </p>

            <div className="flex items-center gap-3 sm:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="footer-social flex h-11 w-11 items-center justify-center border border-white/[0.08] text-platinum/50 transition-all duration-[400ms] hover:-translate-y-0.5 hover:border-gold/40 hover:text-gold"
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={footerItemVariants} className="lg:col-span-8 xl:col-span-7">
            <div className="mb-6 h-px w-10 bg-gold-metallic opacity-40 lg:hidden" />
            <h4 className="font-body mb-8 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-metallic">
              Navigation
            </h4>
            <nav className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
              {FOOTER_NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href.startsWith('#') ? `/${link.href}` : link.href}
                  className={footerLinkClass}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        </div>

        <motion.div variants={footerItemVariants} className="mt-12 sm:mt-14">
          <div className="section-divider-metallic mb-8 sm:mb-10 opacity-60" />
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <p className="font-body text-xs tracking-wide text-platinum/45">
              &copy; {new Date().getFullYear()} Smart Infra Realty Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <a key={link.label} href={link.href} className={`${footerLinkClass} text-xs text-platinum/45 hover:text-platinum`}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
