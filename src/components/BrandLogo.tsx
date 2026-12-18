import { BRAND_CONFIG } from '../data/siteData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Renders the client's original TT Events & Marketing logo without distortion,
 * preserving its original typography, filigree, and proportions.
 */
export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-[2px] border transition-colors ${
        variant === 'light'
          ? 'border-[#C5A46D]/45 shadow-[0_2px_10px_rgba(0,0,0,0.3)]'
          : 'border-[#C5A46D]/70 shadow-[0_2px_10px_rgba(59,7,29,0.14)]'
      } ${className}`}
    >
      <img
        src={BRAND_CONFIG.logoSrc}
        alt={`${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`}
        className="h-11 sm:h-12 w-auto object-contain select-none block"
      />
    </div>
  );
}
