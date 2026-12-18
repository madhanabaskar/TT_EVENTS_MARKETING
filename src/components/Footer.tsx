import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS, SERVICES_DATA } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.75 1.24 1.61 2 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  const iconBtnClass =
    'w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#C5A46D]/45 text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#282126] hover:border-[#C5A46D] transition-colors duration-300';

  return (
    <footer className="bg-[#282126] text-[#E7DCCB] border-t border-[#C5A46D]/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-[#E7DCCB]/80 max-w-sm">
              Founded by {BRAND_CONFIG.founder} in {BRAND_CONFIG.established},{' '}
              {BRAND_CONFIG.name} is a Chennai-based event management company dedicated to
              creating celebrations filled with warmth, elegance, and lasting memories.
            </p>
            <p className="font-serif italic text-lg text-[#C5A46D]">
              “{BRAND_CONFIG.tagline}”
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A46D] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#E7DCCB]/85 hover:text-[#C5A46D] transition-colors"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A46D] mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-[#E7DCCB]/85 hover:text-[#C5A46D] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A46D] mb-5">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-[#E7DCCB]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <a
                  href={BRAND_CONFIG.contact.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {BRAND_CONFIG.contact.address}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <a
                  href={BRAND_CONFIG.contact.phoneHref}
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {BRAND_CONFIG.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.contact.hours}</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <a
                  href={BRAND_CONFIG.contact.emailHref}
                  className="hover:text-[#C5A46D] transition-colors break-all"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </div>
            </div>

            {/* Social & Quick Contact Icons */}
            <div className="pt-3 flex items-center gap-3">
              <a
                href={BRAND_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className={iconBtnClass}
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONFIG.contact.phoneHref}
                aria-label="Call TT Events & Marketing"
                title="Call +91 70102 40731"
                className={iconBtnClass}
              >
                <Phone className="w-4 h-4" />
              </a>
              <span
                role="img"
                aria-label="Instagram (profile link pending confirmation)"
                title="Instagram — profile link pending confirmation"
                className={`${iconBtnClass} opacity-75 cursor-default`}
              >
                <Instagram className="w-4 h-4" />
              </span>
              <span
                role="img"
                aria-label="Facebook (profile link pending confirmation)"
                title="Facebook — profile link pending confirmation"
                className={`${iconBtnClass} opacity-75 cursor-default`}
              >
                <Facebook className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#E7DCCB]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E7DCCB]/65">
          <p>
            © {currentYear} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>Ramapuram, Chennai, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
