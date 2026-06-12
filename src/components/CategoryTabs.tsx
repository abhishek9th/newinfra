import { motion } from 'framer-motion';
import { LUXURY_EASE } from '../lib/motion';
import { cn } from '../lib/utils';

interface CategoryTabsProps<T extends string> {
  categories: readonly T[];
  activeCategory: T;
  onChange: (category: T) => void;
  layoutId: string;
  className?: string;
}

export default function CategoryTabs<T extends string>({
  categories,
  activeCategory,
  onChange,
  layoutId,
  className,
}: CategoryTabsProps<T>) {
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-2.5 sm:gap-3', className)}>
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={cn(
              'relative font-body min-h-11 px-4 py-3 text-[11px] tracking-wide transition-colors duration-500 sm:px-5 sm:text-xs',
              isActive ? 'text-ivory' : 'text-platinum/60 hover:text-ivory',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 border border-gold/35 bg-gold-shine shadow-[inset_0_1px_0_rgba(230,200,120,0.12)]"
                transition={{ duration: 0.72, ease: LUXURY_EASE }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
