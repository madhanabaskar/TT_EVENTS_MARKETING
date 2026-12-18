import { MapPin, Phone, Clock, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ContactForm } from '../components/ContactForm';
import { RevealSection } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { BRAND_CONFIG, CONTACT_HERO_IMAGE } from '../data/siteData';

export function ContactPage() {
  usePageMeta(
    'Contact Us | TT Events & Marketing — Ramapuram, Chennai',
    'Get in touch with TT Events & Marketing in Ramapuram, Chennai to plan your wedding, corporate event, photography, or catering.'
  );

  return (
    <div>
      <Hero
        eyebrow="Get In Touch"
        headline="Let's Make Your Next Event Special."
        supportingText="Share your celebration details with us. We look forward to crafting a memorable experience together."
        image={CONTACT_HERO_IMAGE}
        imageAlt="TT Events & Marketing celebration consultation"
        height="full"
      />

      <section className="py-20 sm:py-28 bg-[#F7F1E8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Contact Details & Google Maps Embed */}
          <RevealSection className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D] mb-3">
                Chennai Studio
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#3B071D] mb-4">
                Connect With Us
              </h2>
              <p className="text-sm text-[#5C5258] leading-relaxed">
                Visit our studio in Ramapuram, Chennai, or reach out by phone or WhatsApp
                to discuss your upcoming celebration.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#C5A46D]/25 pt-7">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B071D]">
                    Address
                  </p>
                  <a
                    href={BRAND_CONFIG.contact.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#282126] hover:text-[#64152F] transition-colors mt-1 leading-relaxed inline-block"
                  >
                    {BRAND_CONFIG.contact.address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B071D]">
                    Phone
                  </p>
                  <a
                    href={BRAND_CONFIG.contact.phoneHref}
                    className="text-sm text-[#282126] hover:text-[#64152F] transition-colors mt-1 inline-block font-medium"
                  >
                    {BRAND_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B071D]">
                    Business Hours
                  </p>
                  <p className="text-sm text-[#282126] mt-1">
                    {BRAND_CONFIG.contact.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B071D]">
                    Email
                  </p>
                  <a
                    href={BRAND_CONFIG.contact.emailHref}
                    className="text-sm text-[#282126] hover:text-[#64152F] transition-colors mt-1 inline-block font-medium break-all"
                  >
                    {BRAND_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Enquiry CTA */}
            <div>
              <a
                href={BRAND_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#3B071D] text-[#F7F1E8] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#64152F] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A46D]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Embedded Google Map + Open in Maps Link */}
            <div className="border border-[#C5A46D]/40 bg-[#E7DCCB]/40 overflow-hidden">
              <iframe
                title="TT Events & Marketing Location — Ramapuram, Chennai"
                src={BRAND_CONFIG.contact.mapsEmbedUrl}
                className="w-full h-64 border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a
                href={BRAND_CONFIG.contact.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-5 py-3 bg-[#3B071D] text-[#F7F1E8] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#64152F] transition-colors"
              >
                <span>Open TT Events in Google Maps</span>
                <ExternalLink className="w-4 h-4 text-[#C5A46D]" />
              </a>
            </div>
          </RevealSection>

          {/* Right Column: Enquiry Form */}
          <RevealSection delay={0.12} className="lg:col-span-7">
            <div className="bg-[#E7DCCB]/40 border border-[#C5A46D]/35 p-7 sm:p-10">
              <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#C5A46D] mb-2">
                Event Enquiry Form
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#3B071D] mb-6">
                Tell Us About Your Occasion
              </h3>
              <ContactForm />
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
