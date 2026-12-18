import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/siteData';

interface PortfolioGridProps {
  showFilters?: boolean;
  limit?: number;
}

export function PortfolioGrid({ showFilters = true, limit }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Events');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const filteredItems =
    activeCategory === 'All Events'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <div>
      {/* Editorial Category Filters */}
      {showFilters && (
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs tracking-[0.16em] uppercase transition-all duration-300 border ${isActive
                    ? 'bg-[#3B071D] text-[#F7F1E8] border-[#3B071D]'
                    : 'bg-transparent text-[#282126]/80 border-[#C5A46D]/35 hover:border-[#3B071D] hover:text-[#3B071D]'
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Editorial Grid */}
      <motion.div
        key={activeCategory}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
      >
                {visibleItems.map((item) => (
                  <article
                    key={item.id}
                    className="group cursor-pointer flex flex-col"
                    onClick={() => setSelectedItem(item)}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#E7DCCB] border border-[#C5A46D]/25">
                      <img
                        src={item.image}
                        alt={`${item.title} (${item.category})`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3B071D]/70 via-[#3B071D]/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                      {item.isSampleInspiration && (
                        <span className="absolute top-3.5 left-3.5 text-[10px] tracking-[0.2em] uppercase bg-[#282126]/80 text-[#E7DCCB] px-2.5 py-1 backdrop-blur-xs">
                          Sample Inspiration
                        </span>
                      )}
                      <div className="absolute bottom-5 left-5 right-5 text-[#F7F1E8]">
                        <p className="text-[11px] tracking-[0.2em] uppercase text-[#C5A46D] mb-1">
                          {item.category}
                        </p>
                        <h3 className="font-serif text-2xl leading-snug">{item.title}</h3>
                      </div>
            </div>
            </article>
          ))}
      </motion.div>

      {/* Project Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#282126]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="portfolio-modal-title"
              className="bg-[#F7F1E8] max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden border border-[#C5A46D]/40 shadow-2xl"
            >
              <div className="md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[440px] bg-[#E7DCCB]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-5 p-7 sm:p-9 flex flex-col justify-between relative">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 p-2 text-[#282126]/70 hover:text-[#3B071D] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div>
                  <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
                    {selectedItem.category}
                  </p>
                  <h3
                    id="portfolio-modal-title"
                    className="font-serif text-3xl text-[#3B071D] leading-tight mb-4"
                  >
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm text-[#5C5258] leading-relaxed mb-6">
                    {selectedItem.description}
                  </p>

                  <div className="border-t border-[#C5A46D]/25 pt-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B071D] font-semibold mb-3">
                      Highlights
                    </p>
                    <ul className="space-y-2">
                      {selectedItem.details.map((detail) => (
                        <li
                          key={detail}
                          className="text-sm text-[#282126]/85 flex items-center gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {selectedItem.isSampleInspiration && (
                  <p className="mt-8 text-xs italic text-[#5C5258] border-t border-[#C5A46D]/20 pt-4">
                    Note: Displayed as curated sample inspiration until verified TT Events
                    client photography is added.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

