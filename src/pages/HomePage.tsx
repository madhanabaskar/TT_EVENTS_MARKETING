import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { CircularGallery } from '../components/CircularGallery';
import { TestimonialCard } from '../components/TestimonialCard';
import { CTASection } from '../components/CTASection';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  ABOUT_INTRO_IMAGE,
  BRAND_CONFIG,
  HERO_IMAGE,
  HOME_SERVICE_HIGHLIGHTS,
  SERVICES_DATA,
  VERIFIED_REVIEWS,
  WHY_CHOOSE_US,
} from '../data/siteData';

const WHY_ICONS = [Sparkles, CheckCircle2, Compass, Layers];

export function HomePage() {
  usePageMeta(
    'TT Events & Marketing — Luxury Event Management in Chennai',
    'TT Events & Marketing, founded by Vignesh in 2017 in Ramapuram, Chennai, delivers luxury event management, professional photography, and catering services.'
  );

  return (
    <div>
      {/* 1. Hero */}
      <Hero
        eyebrow="TT EVENTS & MARKETING"
        headline="Every Celebration Deserves to Be Extraordinary."
        supportingText="From unforgettable celebrations to beautifully captured moments, we bring your special occasions to life with creativity, care and excellence."
        image={HERO_IMAGE}
        imageAlt="Grand floral wedding reception stage designed by TT Events & Marketing"
        primaryCta={{ label: 'Explore Our Work', to: '/portfolio' }}
        secondaryCta={{ label: 'Plan Your Event', to: '/contact' }}
        height="full"
        showScrollIndicator
      />

      {/* 2. About Introduction */}
        <section className="py-12 sm:py-16 bg-[#F7F1E8]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <RevealSection className="lg:col-span-6">
              <div className="relative aspect-[4/3] bg-[#E7DCCB] border border-[#C5A46D]/30 overflow-hidden">
                <img
                  src={ABOUT_INTRO_IMAGE}
                  alt="Circular floral arch reception stage by TT Events & Marketing"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </RevealSection>

            <RevealSection delay={0.12} className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D]">
                Our Story · Est. {BRAND_CONFIG.established}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#3B071D]">
                Creating Memories That Last Forever.
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#5C5258]">
                Founded by {BRAND_CONFIG.founder} in {BRAND_CONFIG.established} and based in{' '}
                {BRAND_CONFIG.location}, {BRAND_CONFIG.name} is built on a simple belief: every
                milestone deserves thoughtful design, calm execution, and heartfelt hospitality.
              </p>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#5C5258]">
                By bringing together dedicated event management, professional photography, and
                attentive catering services, we craft cohesive celebrations that allow you and
                your loved ones to truly feel every sweet moment.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#3B071D] hover:text-[#64152F] transition-colors group"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* 3. Our Services */}
          <section className="py-12 sm:py-16 bg-[#E7DCCB]/55 border-y border-[#C5A46D]/20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <RevealSection className="mb-10">
                  <SectionHeading
                    eyebrow="Our Expertise"
                    title="Everything You Need for a Beautiful Celebration."
                    subtitle="Integrated event planning, photography, and catering tailored to the rhythm and character of your occasion."
                  />
                </RevealSection>

                <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {SERVICES_DATA.map((service) => (
                    <StaggerItem key={service.id} className="h-full">
                      <ServiceCard
                        id={service.id}
                        eyebrow={service.eyebrow}
                        title={service.title}
                        description={service.shortDescription}
                        image={service.image}
                        imageAlt={service.imageAlt}
                        isSampleImage={service.isSampleImage}
                        items={HOME_SERVICE_HIGHLIGHTS[service.id] ?? service.highlights}
                      />
                    </StaggerItem>
                  ))}
                </StaggerGrid>
            </div>
          </section>

          {/* 4. Featured Celebrations — Interactive Circular 3D Gallery */}
          <CircularGallery
            eyebrow="Curated Portfolio"
            heading="Moments Worth Remembering."
            ctaLabel="Explore Full Portfolio"
            ctaTo="/portfolio"
          />

          {/* 5. Why Choose Us */}
            <section className="py-12 sm:py-16 bg-[#64152F] text-[#F7F1E8]">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                  <RevealSection className="mb-10">
                    <SectionHeading
                      eyebrow="The TT Events Promise"
                      title="Why Celebrate With TT Events?"
                      theme="dark"
                    />
                  </RevealSection>

                  <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                    {WHY_CHOOSE_US.map((item, idx) => {
                      const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                      return (
                        <StaggerItem key={item.title}>
                          <div className="h-full p-7 border border-[#C5A46D]/30 bg-[#3B071D]/45 flex flex-col">
                            <Icon className="w-6 h-6 text-[#C5A46D] mb-5" strokeWidth={1.5} />
                            <h3 className="font-serif text-2xl text-[#F7F1E8] mb-3">
                              {item.title}
                            </h3>
                            <p className="text-sm text-[#E7DCCB]/85 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </StaggerItem>
                      );
                    })}
                  </StaggerGrid>
              </div>
            </section>

            {/* 6. Kind Words – Verified Client Testimonials */}
              <section className="py-12 sm:py-16 bg-[#E7DCCB]/50">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                    <RevealSection className="mb-10">
                      <SectionHeading
                        eyebrow="Client Reflections"
                        title="Kind Words From Our Clients."
                        subtitle="Words shared by families and hosts who celebrated their milestones with TT Events & Marketing."
                      />
                    </RevealSection>

                    <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-7">
                      {VERIFIED_REVIEWS.map((review) => (
                        <StaggerItem key={review.id}>
                          <TestimonialCard
                            clientName={review.clientName}
                            eventType={review.eventType}
                            reviewText={review.reviewText}
                            rating={review.rating}
                            sourceLabel={review.timeLabel}
                          />
                        </StaggerItem>
                      ))}
                    </StaggerGrid>
                </div>
              </section>

              {/* 7. Final CTA */}
              <CTASection
                heading="Let's Create Something Beautiful."
                supportingText="Tell us about your next celebration. Let's make it a moment worth remembering."
                buttonLabel="Start Planning Your Event"
              />
            </div>
            );
}
