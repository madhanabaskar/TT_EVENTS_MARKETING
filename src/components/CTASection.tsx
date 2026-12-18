import { Link } from 'react-router-dom';
import { RevealSection } from './MotionPrimitives';

interface CTASectionProps {
  eyebrow?: string;
  heading: string;
  supportingText: string;
  buttonLabel: string;
  buttonTo?: string;
}

export function CTASection({
  eyebrow = 'Begin Your Journey',
  heading,
  supportingText,
  buttonLabel,
  buttonTo = '/contact',
}: CTASectionProps) {
  return (
    <section className="relative bg-[#3B071D] text-[#F7F1E8] py-14 sm:py-18 overflow-hidden">
      {/* Subtle decorative champagne border frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C5A46D]/20" />

      <RevealSection className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#C5A46D] mb-4">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl leading-[1.15] font-medium text-[#F7F1E8]">
          {heading}
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#E7DCCB]/90 leading-relaxed max-w-xl mx-auto">
          {supportingText}
        </p>
        <div className="mt-9">
          <Link
            to={buttonTo}
            className="inline-block px-9 py-4 bg-[#C5A46D] text-[#282126] text-xs font-semibold tracking-[0.22em] uppercase hover:bg-[#D8BF91] transition-colors duration-300"
          >
            {buttonLabel}
          </Link>
        </div>
      </RevealSection>
    </section>
  );
}

