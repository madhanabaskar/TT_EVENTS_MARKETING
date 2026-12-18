import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { CTASection } from '../components/CTASection';
import { RevealSection } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { SERVICES_DATA, SERVICES_HERO_IMAGE } from '../data/siteData';

export function ServicesPage() {
  usePageMeta(
    'Services | TT Events & Marketing — Event Management, Photography & Catering',
    'Explore TT Events & Marketing services in Chennai: Event Management, Professional Photography, and Catering Services.'
  );

  return (
    <div>
      <Hero
        eyebrow="What We Offer"
        headline="Thoughtful Services for Every Occasion."
        supportingText="From full-scale event management and bespoke decor to professional photography and catering."
        image={SERVICES_HERO_IMAGE}
        imageAlt="TT Events & Marketing event services showcase"
        height="full"
      />

      <div className="bg-[#F7F1E8]">
        {SERVICES_DATA.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-20 sm:py-28 scroll-mt-20 ${
                index % 2 === 1 ? 'bg-[#E7DCCB]/50 border-y border-[#C5A46D]/20' : ''
              }`}
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <RevealSection
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative aspect-[4/3] bg-[#E7DCCB] border border-[#C5A46D]/30 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    {service.isSampleImage && (
                      <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.2em] uppercase bg-[#3B071D]/80 text-[#E7DCCB] px-2.5 py-1">
                        Sample Inspiration
                      </span>
                    )}
                  </div>
                </RevealSection>

                <RevealSection
                  delay={0.1}
                  className={`lg:col-span-6 space-y-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D]">
                    {service.eyebrow}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-[#3B071D] leading-[1.15]">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#5C5258] leading-relaxed">
                    {service.fullDescription}
                  </p>

                  <div className="border-t border-[#C5A46D]/25 pt-6">
                    <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#3B071D] mb-4">
                      Service Highlights
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#282126]/85 flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#3B071D] text-[#F7F1E8] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#64152F] transition-colors group"
                    >
                      <span>Enquire About {service.title}</span>
                      <ArrowRight className="w-4 h-4 text-[#C5A46D] transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </RevealSection>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        heading="Discuss Your Event"
        supportingText="Tell us what you are celebrating and our team will help tailor the right combination of services."
        buttonLabel="Start Planning Your Event"
      />
    </div>
  );
}
