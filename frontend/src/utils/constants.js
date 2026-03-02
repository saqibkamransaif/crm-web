export const BRAND = {
  name: import.meta.env.VITE_BRAND_NAME || 'AutoFlow CRM',
  tagline: 'Your fully automated revenue system — live in 24 hours.',
  bookingUrl: import.meta.env.VITE_BOOKING_URL || '#book-demo',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'hello@autoflowcrm.com',
};

export const PRICING = {
  system: {
    monthly: 297,
    setup: 497,
    label: 'System Only',
    description: 'The full automation platform — you run it yourself.',
  },
  managed: {
    monthly: 997,
    setup: 497,
    label: 'System + Account Manager',
    description: 'Everything in System Only, plus a dedicated full-time account manager who runs it for you.',
  },
  currency: 'USD',
  symbol: '$',
};

export const SYSTEM_FLOW = [
  { step: 1, label: 'Ads / Forms', description: 'Lead enters from any source' },
  { step: 2, label: 'Lead Inbox', description: 'Captured and logged automatically' },
  { step: 3, label: 'AI Qualification', description: 'Instant SMS, qualifying conversation' },
  { step: 4, label: 'Calendar Booking', description: 'Qualified leads book instantly' },
  { step: 5, label: 'Pipeline Tracking', description: 'Visual deal progression' },
  { step: 6, label: 'Contract + Payment', description: 'E-sign and Stripe in one flow' },
  { step: 7, label: 'Onboarding', description: 'Automated client onboarding' },
  { step: 8, label: 'Review Automation', description: '15-day reputation campaign' },
];
