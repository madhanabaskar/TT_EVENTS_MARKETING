import { Hero } from '../components/Hero';
import { CircularGallery } from '../components/CircularGallery';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { CTASection } from '../components/CTASection';
import { RevealSection } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { ABOUT_INTRO_IMAGE } from '../data/siteData';

export function PortfolioPage() {
  usePageMeta(
    'Portfolio | TT Events & Marketing — Chennai',
    'Browse TT Events & Marketing celebrations across weddings, birthday celebrations, theme events, and special occasions.'
  );

  return (
    <div>
      <Hero
        eyebrow="Editorial Gallery"
        headline="Celebrations Framed With Elegance."
        supportingText="A curated showcase of our wedding stages, birthday themes, and bespoke celebrations across Chennai."
        image={ABOUT_INTRO_IMAGE}
        imageAlt="Circular floral reception stage by TT Events & Marketing"
        height="full"
      />

      <CircularGallery
        eyebrow="Interactive 3D Showcase"
        heading="Explore Our Celebrations."
      />

      <section className="py-20 sm:py-28 bg-[#F7F1E8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <RevealSection className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C5A46D] mb-3">
              Curated Collection
            </p>
            <p className="text-sm text-[#5C5258] leading-relaxed">
              Select a category below to filter celebrations, or click any photograph to
              view event details.
            </p>
          </RevealSection>

          <PortfolioGrid showFilters />
        </div>
      </section>

      <CTASection
        heading="Envisioning Your Own Celebration?"
        supportingText="Let's discuss the atmosphere, styling, and details that will make your occasion unforgettable."
        buttonLabel="Plan Your Event"
      />
    </div>
  );
}
