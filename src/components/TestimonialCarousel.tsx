import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TestimonialCard } from './TestimonialCard';
import type { ClientReview } from '../data/siteData';

interface TestimonialCarouselProps {
  reviews: ClientReview[];
  intervalMs?: number;
}

export function TestimonialCarousel({
  reviews,
  intervalMs = 4500,
}: TestimonialCarouselProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateVisibleCount = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setVisibleCount(1);
      } else if (w < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  useEffect(() => {
    if (activeIndex > maxIndex) {
      setActiveIndex(0);
    }
  }, [activeIndex, maxIndex]);

  useEffect(() => {
    if (shouldReduceMotion || isPaused || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, maxIndex, intervalMs]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative"
    >
      {/* Carousel Viewport */}
      <div className="overflow-hidden py-2">
        <motion.div
          animate={{
            x: `-${(activeIndex * 100) / visibleCount}%`,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex"
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              style={{ flex: `0 0 ${100 / visibleCount}%` }}
              className="px-3"
            >
              <TestimonialCard
                clientName={review.clientName}
                eventType={review.eventType}
                reviewText={review.reviewText}
                rating={review.rating}
                sourceLabel={review.timeLabel}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Controls & Dots */}
      {maxIndex > 0 && (
        <div className="mt-7 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-full border border-[#C5A46D]/50 text-[#3B071D] flex items-center justify-center hover:bg-[#3B071D] hover:text-[#F7F1E8] hover:border-[#3B071D] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to testimonial slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-7 bg-[#3B071D]'
                    : 'w-2 bg-[#C5A46D]/55 hover:bg-[#C5A46D]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-9 h-9 rounded-full border border-[#C5A46D]/50 text-[#3B071D] flex items-center justify-center hover:bg-[#3B071D] hover:text-[#F7F1E8] hover:border-[#3B071D] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

