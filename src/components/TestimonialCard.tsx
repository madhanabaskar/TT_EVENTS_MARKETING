import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  clientName: string;
  eventType: string;
  reviewText: string;
  rating?: number;
  sourceLabel?: string;
}

export function TestimonialCard({
  clientName,
  eventType,
  reviewText,
  rating = 5,
  sourceLabel = 'Google Review',
}: TestimonialCardProps) {
  return (
    <article className="group relative bg-[#F7F1E8] border border-[#C5A46D]/35 p-8 sm:p-9 flex flex-col justify-between h-full transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-[#C5A46D] hover:shadow-[0_18px_42px_rgba(59,7,29,0.1)]">
      <div>
        <div className="flex items-center justify-between mb-5">
          <Quote
            className="w-6 h-6 text-[#C5A46D] transition-transform duration-300 group-hover:scale-110"
            strokeWidth={1.5}
          />
          <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: rating }).map((_, i) => (
              <Star
                key={i}
                className="w-3.5 h-3.5 fill-[#C5A46D] text-[#C5A46D] transition-transform duration-300 group-hover:scale-105"
              />
            ))}
          </div>
        </div>
        <p className="font-serif text-xl sm:text-[1.32rem] leading-relaxed text-[#282126]">
          “{reviewText}”
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-[#C5A46D]/20 group-hover:border-[#C5A46D]/45 transition-colors duration-300 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#3B071D] tracking-wide transition-colors duration-300 group-hover:text-[#64152F]">
            {clientName}
          </p>
          <p className="text-xs text-[#5C5258] tracking-[0.08em] uppercase mt-1">
            {eventType}
          </p>
        </div>
        <span className="text-[10px] tracking-[0.16em] uppercase text-[#C5A46D] shrink-0">
          {sourceLabel}
        </span>
      </div>

      {/* Subtle Champagne Bottom Accent Line on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#C5A46D] transition-all duration-500 ease-out group-hover:w-full"
      />
    </article>
  );
}
