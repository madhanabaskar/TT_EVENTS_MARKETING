# TT Events & Marketing

Luxury editorial website for **TT Events & Marketing** — a Chennai-based event management, professional photography, and catering company founded by Vignesh in 2017.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (Burgundy Luxe design tokens)
- Framer Motion (with `prefers-reduced-motion` support)
- React Router

## Client Asset & Content Integration Guide
All editable brand configuration, placeholders, and portfolio items live in `src/data/siteData.ts`:

1. **Original Logo**: Place the client's transparent logo file at `public/tt-events-logo.png` (or update `BRAND_CONFIG.logoPath` in `src/data/siteData.ts`). `BrandLogo` preserves its original proportions without distortion.
2. **Contact Details & Form Endpoint**: Update `BRAND_CONFIG.contact` in `src/data/siteData.ts` with the verified phone number, email, WhatsApp number, exact Ramapuram address, and optional Formspree/backend endpoint URL.
3. **Portfolio & Founder Portrait**: Replace `PORTFOLIO_ITEMS` sample inspiration images and the About page founder portrait slot with verified client photography.
4. **Testimonials**: Replace the placeholder `TestimonialCard` entries in `src/pages/HomePage.tsx` with verified client reviews.

## Scripts
```bash
npm run dev      # Start local development server
npm run build    # Type-check and build production bundle
npm run preview  # Preview production build locally
```
