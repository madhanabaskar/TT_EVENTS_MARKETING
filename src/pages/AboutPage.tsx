import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { BRAND_CONFIG, SERVICES_DATA } from '../data/siteData';

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understanding Your Vision',
    description:
      'Every celebration begins with listening—learning your story, cultural traditions, aesthetic preferences, and priorities.',
  },
  {
    step: '02',
    title: 'Planning & Coordination',
    description:
      'We structure timelines, venues, decor concepts, photography coverage, and catering logistics with clarity and precision.',
  },
  {
    step: '03',
    title: 'Creative Execution',
    description:
      'Our team brings together floral styling, spatial design, lighting, and hospitality details with refined taste.',
  },
  {
    step: '04',
    title: 'Memorable Celebrations',
    description:
      'On the day of your event, we manage every transition seamlessly so you can be fully present with your guests.',
  },
];

export function AboutPage() {
  usePageMeta(
    'About Us | TT Events & Marketing — Chennai',
    'Learn about TT Events & Marketing, founded by Vignesh in 2017 in Ramapuram, Chennai, specializing in event management, photography, and catering.'
  );

  return (
    <div>
      {/* 1. About Hero */}
      <Hero
        eyebrow="About TT Events & Marketing"
        headline="The People Behind Every Beautiful Celebration."
        supportingText="Founded in Chennai in 2017, dedicated to thoughtful event management, timeless photography, and warm hospitality."
        image="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=85&w=1800"
        imageAlt="Elegant floral celebration backdrop"
        height="full"
      />

      {/* 2. Our Story */}
      <section className="py-20 sm:py-28 bg-[#F7F1E8]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12 text-center">
          <RevealSection className="space-y-6">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D]">
              Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#3B071D] leading-[1.15]">
              Rooted in Chennai, Built Around Meaningful Moments.
            </h2>
            <div className="editorial-rule max-w-xs mx-auto my-6" />
            <p className="text-base sm:text-lg text-[#5C5258] leading-relaxed max-w-3xl mx-auto">
              {BRAND_CONFIG.name} was founded by {BRAND_CONFIG.founder} in{' '}
              {BRAND_CONFIG.established} in {BRAND_CONFIG.location}. From the beginning,
              our focus has been clear: to bring structure, creativity, and genuine care to
              every celebration we undertake.
            </p>
            <p className="text-base sm:text-lg text-[#5C5258] leading-relaxed max-w-3xl mx-auto">
              Whether orchestrating a traditional wedding, a corporate conference, or an
              intimate family gathering, we believe great event management is felt in the calm
              confidence of the hosts and the warmth experienced by every guest.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* 3. Our Approach */}
      <section className="py-20 sm:py-28 bg-[#E7DCCB]/55 border-y border-[#C5A46D]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <RevealSection className="mb-14">
            <SectionHeading
              eyebrow="How We Work"
              title="Our Approach"
              subtitle="A calm, structured process designed to turn your ideas into an effortless celebration."
            />
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {APPROACH_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="group relative h-full bg-[#F7F1E8] border border-[#C5A46D]/30 p-7 flex flex-col transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-[#C5A46D] hover:shadow-[0_18px_42px_rgba(59,7,29,0.1)]">
                  <span className="font-serif text-3xl text-[#C5A46D] mb-4 transition-transform duration-300 group-hover:scale-105 origin-left">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-2xl text-[#3B071D] mb-3 transition-colors duration-300 group-hover:text-[#64152F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C5258] leading-relaxed">
                    {item.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#C5A46D] transition-all duration-500 ease-out group-hover:w-full"
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Our Expertise */}
      <section className="py-20 sm:py-28 bg-[#F7F1E8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <RevealSection className="mb-14">
            <SectionHeading
              eyebrow="Three Pillars"
              title="Our Expertise"
              subtitle="Every celebration benefits from cohesive planning, visual storytelling, and gracious hospitality."
            />
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service) => (
              <StaggerItem key={service.id}>
                <div className="group relative h-full border border-[#C5A46D]/30 bg-[#E7DCCB]/35 p-8 transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-[#C5A46D] hover:bg-[#F7F1E8] hover:shadow-[0_18px_42px_rgba(59,7,29,0.1)]">
                  <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
                    {service.eyebrow}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#3B071D] mb-3 transition-colors duration-300 group-hover:text-[#64152F]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#5C5258] leading-relaxed">
                    {service.fullDescription}
                  </p>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#C5A46D] transition-all duration-500 ease-out group-hover:w-full"
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Founder Introduction */}
      <section className="py-20 sm:py-28 bg-[#64152F] text-[#F7F1E8]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <RevealSection className="md:col-span-5">
            <div className="aspect-[4/5] bg-[#3B071D] border border-[#C5A46D]/40 flex flex-col items-center justify-center p-8 text-center">
              <p className="text-xs tracking-[0.24em] uppercase text-[#C5A46D] mb-2">
                Founder Portrait
              </p>
              <p className="font-serif text-2xl text-[#F7F1E8]">Vignesh</p>
              <p className="mt-3 text-xs text-[#E7DCCB]/75 max-w-xs leading-relaxed">
                Space reserved for verified founder photograph supplied by TT Events &amp;
                Marketing.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={0.12} className="md:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D]">
              Founder
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F7F1E8]">
              {BRAND_CONFIG.founder}
            </h2>
            <p className="text-base text-[#E7DCCB]/90 leading-relaxed">
              Vignesh founded {BRAND_CONFIG.name} in {BRAND_CONFIG.established} in{' '}
              {BRAND_CONFIG.location}, guided by a commitment to thoughtful planning,
              creative event design, and reliable coordination.
            </p>
            <p className="text-sm italic text-[#E7DCCB]/75 border-l-2 border-[#C5A46D] pl-4">
              [Verified founder biography and personal note can be placed here once supplied
              by the client.]
            </p>
          </RevealSection>
        </div>
      </section>

      {/* 6. Final CTA */}
      <CTASection
        heading="Let's Plan Your Next Celebration."
        supportingText="Share your occasion with us and let our team help bring your vision together with care."
        buttonLabel="Start Planning Your Event"
      />
    </div>
  );
}

