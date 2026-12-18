import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setScrolled(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isLightHeader = scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 py-4 transition-[background-color,box-shadow] duration-300 ${
          mobileOpen
            ? 'bg-[#3B071D]'
            : isLightHeader
              ? 'bg-[#F7F1E8]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(59,7,29,0.06)]'
              : 'bg-gradient-to-b from-[#3B071D]/75 via-[#3B071D]/35 to-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex items-center justify-between"
        >
          <Link
            to="/"
            aria-label="TT Events & Marketing Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-sm"
          >
            <BrandLogo variant={isLightHeader && !mobileOpen ? 'dark' : 'light'} />
          </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-9">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.filter((item) => item.path !== '/contact').map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `group relative py-1 text-[13px] font-medium tracking-[0.18em] transition-colors duration-300 focus:outline-none focus-visible:text-[#C5A46D] ${
                      isLightHeader
                        ? isActive
                          ? 'text-[#3B071D]'
                          : 'text-[#282126]/80 hover:text-[#3B071D]'
                        : isActive
                          ? 'text-[#F7F1E8]'
                          : 'text-[#F7F1E8]/85 hover:text-[#F7F1E8]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D] transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className={`inline-flex items-center px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 border ${
              location.pathname === '/contact'
                ? 'bg-[#C5A46D] border-[#C5A46D] text-[#282126]'
                : isLightHeader
                  ? 'border-[#3B071D] text-[#3B071D] hover:bg-[#3B071D] hover:text-[#F7F1E8]'
                  : 'border-[#C5A46D] text-[#F7F1E8] bg-[#3B071D]/40 hover:bg-[#C5A46D] hover:text-[#282126]'
            }`}
          >
            Plan Your Event
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`lg:hidden p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
            isLightHeader && !mobileOpen ? 'text-[#3B071D]' : 'text-[#F7F1E8]'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>
      </header>

      {/* Mobile Drawer (rendered outside <header> so backdrop-blur never traps fixed positioning) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden fixed inset-x-0 top-[76px] sm:top-[80px] bottom-0 bg-[#3B071D] text-[#F7F1E8] z-40 flex flex-col justify-between px-6 py-10 overflow-y-auto"
          >
            <ul className="flex-1 flex flex-col items-center justify-center space-y-8 text-center">
              {NAV_LINKS.filter((item) => item.path !== '/contact').map((item, idx) => (
                <motion.li
                  key={item.path}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => {
                      setMobileOpen(false);
                      setScrolled(false);
                    }}
                    className={({ isActive }) =>
                      `block font-serif text-4xl sm:text-5xl tracking-[0.08em] transition-colors focus:outline-none focus-visible:text-[#C5A46D] ${
                        isActive ? 'text-[#C5A46D]' : 'text-[#F7F1E8] hover:text-[#C5A46D]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>

            <div className="pt-8 border-t border-[#C5A46D]/25 space-y-4">
              <Link
                to="/contact"
                onClick={() => {
                  setMobileOpen(false);
                  setScrolled(false);
                }}
                className="block w-full text-center py-3.5 px-6 bg-[#C5A46D] text-[#282126] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#D8BF91] transition-colors"
              >
                Plan Your Event
              </Link>
              <p className="text-xs text-[#E7DCCB]/75 text-center tracking-wider">
                Ramapuram, Chennai · Feel This Sweet Moment
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

