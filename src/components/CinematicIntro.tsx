import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BRAND_CONFIG } from '../data/siteData';

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
}

export function CinematicIntro() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  // 12 subtle floating champagne-gold dust motes
  const particles: Particle[] = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, idx) => ({
        id: idx,
        left: `${10 + ((idx * 73) % 80)}%`,
        top: `${15 + ((idx * 57) % 70)}%`,
        size: idx % 3 === 0 ? 4 : 2.5,
        delay: (idx % 5) * 0.18,
        duration: 2.4 + (idx % 3) * 0.5,
      })),
    []
  );

  const dismiss = () => {
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    if (shouldReduceMotion) {
      dismiss();
      return;
    }

    const timer = window.setTimeout(() => {
      dismiss();
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [visible, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="TT Events & Marketing opening animation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#3B071D] flex flex-col items-center justify-center px-6 overflow-hidden select-none"
        >
          {/* Soft Ambient Burgundy & Champagne Glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="pointer-events-none absolute w-[420px] h-[420px] sm:w-[620px] sm:h-[620px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(197,164,109,0.16) 0%, rgba(100,21,47,0.45) 45%, rgba(59,7,29,0) 72%)',
            }}
          />

          {/* Subtle Floating Champagne-Gold Particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: [0, 0.55, 0],
                  y: -26,
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: 'easeInOut',
                }}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
                className="absolute rounded-full bg-[#C5A46D]/80"
              />
            ))}
          </div>

          {/* Center Logo + Golden Light Sweep */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.15, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[2px] border border-[#C5A46D]/50 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
            >
              <img
                src={BRAND_CONFIG.logoSrc}
                alt={`${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`}
                className="h-24 sm:h-32 w-auto object-contain block"
              />

              {/* Delicate Golden Light Sweep */}
              <motion.div
                aria-hidden="true"
                initial={{ x: '-140%' }}
                animate={{ x: '240%' }}
                transition={{ duration: 1.35, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 w-2/3 -skew-x-12"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(216,191,145,0.28) 50%, transparent 100%)',
                }}
              />
            </motion.div>

            {/* Original Tagline Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 font-serif italic text-xl sm:text-2xl text-[#E7DCCB] tracking-wide"
            >
              Feel this Sweet Moment
            </motion.p>

            {/* Subtle Expanding Hairline */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent"
            />
          </div>

          {/* Non-blocking Skip Button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-7 right-6 sm:bottom-9 sm:right-10 text-[11px] tracking-[0.24em] uppercase text-[#E7DCCB]/65 hover:text-[#C5A46D] transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

