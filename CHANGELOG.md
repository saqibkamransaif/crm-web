# Changelog

## [2026-03-01]

### [Frontend] Initial Website Build
- Created React SPA marketing website using Vite + Tailwind CSS
- Built dark-themed premium SaaS design (indigo primary, orange accent CTAs)
- Homepage with hero, trust bar, stats, features grid, how it works, system flow diagram, testimonials, pricing teaser, and CTA sections
- Features page with detailed breakdown of 6 core features + 5 advanced features
- Pricing page with single plan ($297/mo + $497 setup), full inclusions list, and FAQ accordion
- Solutions overview page with 4 industry cards
- Data-driven niche page system — one template component renders all 4 industries:
  - Dentists (appointment booking, no-show reduction, reviews)
  - Lawyers (consultation booking, client intake, retainer collection)
  - Commercial Construction (bid follow-up, pipeline tracking, milestone payments)
  - Janitorial Companies (quote follow-up, scheduling, client retention)
- Contact page with form and Calendly embed placeholder
- 404 page
- Mobile-responsive layout with fixed navbar and footer
- Framer Motion scroll animations
- SPA routing with React Router v6 and lazy-loaded pages
- .htaccess for Hostinger SPA deployment
- Build output committed to Git (build/ folder tracked)
- Brand name placeholder "AutoFlow CRM" — easily swappable via constants.js and .env

### Notes
- Testimonials are placeholders — swap with real client testimonials when available
- Contact form is UI-only (no backend) — wire to email service or GHL when ready
- Calendly embed slot ready on contact page — embed actual widget when booking URL is set
- Brand name "AutoFlow CRM" is a placeholder — update VITE_BRAND_NAME in .env files to change globally
