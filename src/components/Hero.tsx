import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  eyebrow?: string;
  headline: string;
  supportingText?: string;
  image: string;
  imageAlt: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  height?: 'full' | 'medium';
  showScrollIndicator?: boolean;
}

export function Hero({
  eyebrow,
  headline,
  supportingText,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
  height = 'full',
  showScrollIndicator = false,
}: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const heightClasses =
    height === 'full'
      ? 'min-h-[100dvh] lg:min-h-screen'
      : 'min-h-[58vh] lg:min-h-[66vh]';

  return (
    <section
      ref={containerRef}
      className={`relative ${heightClasses} flex items-center justify-center overflow-hidden bg-[#3B071D]`}
    >
      {/* Background Photography with Subtle Desktop Parallax */}
      <motion.div
        style={shouldReduceMotion || !isDesktop ? undefined : { y: imageY }}
        className="absolute inset-0 -top-10 -bottom-10"
      >
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
      </motion.div>

      {/* Deep Burgundy Editorial Overlay + Center Readability Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(59,7,29,0.62) 0%, rgba(59,7,29,0.38) 55%, rgba(40,33,38,0.58) 100%), linear-gradient(180deg, rgba(59,7,29,0.45) 0%, rgba(59,7,29,0.28) 50%, rgba(40,33,38,0.62) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center pt-24 pb-16">
        {eyebrow && (
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs sm:text-[13px] font-medium tracking-[0.3em] uppercase text-[#C5A46D] mb-5 drop-shadow-[0_2px_10px_rgba(20,3,10,0.8)]"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.08] font-medium text-[#F7F1E8] drop-shadow-[0_3px_18px_rgba(20,3,10,0.75)]"
        >
          {headline}
        </motion.h1>

        {supportingText && (
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base sm:text-lg text-[#F7F1E8]/95 max-w-2xl mx-auto leading-relaxed font-normal drop-shadow-[0_2px_12px_rgba(20,3,10,0.85)]"
          >
            {supportingText}
          </motion.p>
        )}

        {(primaryCta || secondaryCta) && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {primaryCta && (
              <Link
                to={primaryCta.to}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#C5A46D] text-[#282126] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#D8BF91] transition-colors duration-300"
              >
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link
                to={secondaryCta.to}
                className="w-full sm:w-auto px-8 py-3.5 border border-[#E7DCCB]/60 text-[#F7F1E8] text-xs font-medium tracking-[0.2em] uppercase hover:border-[#C5A46D] hover:bg-[#3B071D]/60 transition-colors duration-300"
              >
                {secondaryCta.label}
              </Link>
            )}
          </motion.div>
        )}
      </div>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#E7DCCB]/75"
        >
          <span className="text-[10px] tracking-[0.26em] uppercase">Scroll</span>
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-[#C5A46D]" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

