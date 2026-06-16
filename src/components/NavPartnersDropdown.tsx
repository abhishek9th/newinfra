import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PARTNER_NAV_ITEMS, getPartnerPath } from '../content/partnerPages';
import { LUXURY_EASE } from '../lib/motion';
import { cn } from '../lib/utils';

const triggerClassName =
  'nav-partners-trigger relative inline-flex items-center gap-1.5 font-body text-[11px] text-platinum/70 tracking-wide transition-colors duration-500 hover:text-gold lg:text-[12px] xl:text-[13px]';

const dropdownItemClassName =
  'nav-partners-item font-body block w-full px-5 py-3.5 text-left text-[12px] tracking-wide text-platinum/75 transition-colors duration-500 hover:bg-gold/5 hover:text-gold';

interface NavPartnersDropdownProps {
  variant?: 'desktop' | 'mobile';
  onNavigate?: () => void;
}

export default function NavPartnersDropdown({
  variant = 'desktop',
  onNavigate,
}: NavPartnersDropdownProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isPartnerRoute = location.pathname.startsWith('/partners/');
  const isActive = isPartnerRoute || isOpen;

  useEffect(() => {
    if (variant !== 'desktop') return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [variant]);

  const handleItemClick = () => {
    setIsOpen(false);
    onNavigate?.();
  };

  if (variant === 'mobile') {
    return (
      <div className="border-b border-ivory/5">
        <button
          type="button"
          className="font-body flex w-full items-center justify-between py-4 text-sm text-platinum/70 transition-colors duration-500 hover:text-gold"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span>Our Partners</span>
          <ChevronDown
            className={cn('h-4 w-4 transition-transform duration-500', isOpen && 'rotate-180')}
            strokeWidth={1.5}
          />
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="overflow-hidden"
            >
              <div className="pb-3 pl-3">
                {PARTNER_NAV_ITEMS.map((item) => (
                  <Link
                    key={item.slug}
                    to={getPartnerPath(item.slug)}
                    className="font-body block break-words border-b border-ivory/5 py-3.5 text-sm text-platinum/60 transition-colors duration-500 hover:text-gold"
                    onClick={handleItemClick}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="nav-partners-dropdown relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        className={cn(triggerClassName, isActive && 'text-gold')}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span
          className={cn(
            'after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-500',
            isActive ? 'after:w-full' : 'after:w-0',
          )}
        >
          Our Partners
        </span>
        <ChevronDown
          className={cn('h-3.5 w-3.5 transition-transform duration-500', isOpen && 'rotate-180')}
          strokeWidth={1.5}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="nav-partners-menu absolute left-1/2 top-[calc(100%+0.75rem)] z-50 min-w-[15.5rem] -translate-x-1/2 border border-gold/20 bg-brand-bg/96 py-2 shadow-[0_16px_48px_rgba(0,0,0,0.55)] backdrop-blur-md"
            role="menu"
          >
            <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
            {PARTNER_NAV_ITEMS.map((item) => (
              <Link
                key={item.slug}
                to={getPartnerPath(item.slug)}
                role="menuitem"
                className={dropdownItemClassName}
                onClick={handleItemClick}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
