export const coreFeatures = [
  {
    id: 'lead-intake',
    icon: 'FunnelIcon',
    title: 'Lead Intake',
    tagline: 'Capture leads from everywhere. Miss nothing.',
    description:
      'Connect every source — Facebook ads, Google ads, website forms, landing pages — into one unified inbox. Every lead is logged, timestamped, and immediately entered into your follow-up workflow.',
    bullets: [
      'Multi-source capture (ads, forms, landing pages, phone tracking)',
      'Unified lead inbox — all leads in one place',
      'Instant lead notification to your team',
      'Automatic lead source tracking for ROI reporting',
    ],
  },
  {
    id: 'ai-revenue-flow',
    icon: 'BoltIcon',
    title: 'AI Revenue Flow',
    tagline: 'Respond in 90 seconds. Qualify automatically. Book or nurture.',
    description:
      'The moment a lead comes in, our AI sends a personalized SMS within 90 seconds. It qualifies the lead through conversation, books them on your calendar if ready, or places them into a nurture sequence.',
    bullets: [
      'AI-powered SMS response within 90 seconds',
      'Intelligent lead qualification via conversational SMS',
      'Automatic calendar booking for qualified leads',
      '15-day nurture sequence for not-yet-ready leads',
      'Re-engagement campaigns for cold leads',
    ],
  },
  {
    id: 'calendar',
    icon: 'CalendarIcon',
    title: 'Calendar System',
    tagline: 'Fill your calendar without lifting a finger.',
    description:
      'A complete scheduling system that handles booking, confirmations, reminders, and rescheduling automatically. Connect your existing Google Calendar or use the built-in scheduler.',
    bullets: [
      'Online booking with real-time availability',
      'Automated confirmation SMS + email',
      'Reminders at 48hrs, 24hrs, and 2hrs before appointments',
      'One-tap rescheduling for clients',
      'No-show follow-up sequence',
      'Google Calendar two-way sync',
    ],
  },
  {
    id: 'pipeline',
    icon: 'ChartBarIcon',
    title: 'Pipeline System',
    tagline: 'See every deal. Know exactly where every lead stands.',
    description:
      'A visual drag-and-drop pipeline that tracks every lead from first contact through closed deal. Customizable stages, deal values, and automated actions at each stage.',
    bullets: [
      'Visual kanban pipeline with drag-and-drop',
      'Customizable stages for your sales process',
      'Deal value tracking and revenue forecasting',
      'Automated actions triggered by stage changes',
      'Team assignment and task creation',
    ],
  },
  {
    id: 'contracts-payments',
    icon: 'DocumentCheckIcon',
    title: 'Contracts + Payments',
    tagline: 'Send, sign, and get paid — from one link.',
    description:
      'Send contracts via SMS or email, collect e-signatures legally, and receive payment via Stripe — all from one automated workflow. Clients handle everything from their phone.',
    bullets: [
      'Professionally designed contract templates',
      'Legally binding e-signatures',
      'Stripe payment integration (one-time and recurring)',
      'Automated payment reminders for overdue invoices',
      'Invoice generation and tracking',
      'Payment milestone automation for project-based businesses',
    ],
  },
  {
    id: 'reputation',
    icon: 'StarIcon',
    title: 'Reputation Engine',
    tagline: 'Turn happy clients into 5-star reviews automatically.',
    description:
      'After every job or appointment, the system sends a perfectly timed review request. Happy clients go to Google. Unhappy ones come to your inbox privately — protecting your rating.',
    bullets: [
      'Automated post-service review requests via SMS',
      'Smart routing: happy clients to Google, unhappy to private inbox',
      'Multi-platform support (Google, Facebook, industry-specific)',
      'Review monitoring and alert notifications',
      'Monthly reputation report',
    ],
  },
];

export const advancedFeatures = [
  {
    id: 'roi-dashboard',
    title: 'ROI Dashboard',
    description:
      'See the exact revenue generated — leads captured, deals closed, revenue collected — all in one real-time dashboard.',
  },
  {
    id: 'ai-lead-scoring',
    title: 'AI Lead Scoring',
    description:
      'Our AI scores every lead on likelihood to convert based on behavior, response patterns, and engagement.',
  },
  {
    id: 'analytics',
    title: 'Advanced Analytics',
    description:
      'Source attribution, conversion rates, pipeline velocity, and revenue forecasting. Know exactly what works.',
  },
  {
    id: 'team-tools',
    title: 'Team Collaboration',
    description:
      'Task assignment, internal notes, team notifications, and role-based access — everything your team needs.',
  },
  {
    id: 'integrations',
    title: '250+ Integrations',
    description:
      'Connect with tools you already use — QuickBooks, Zapier, Calendly, Google Workspace, and hundreds more.',
  },
];

export const getFeatureById = (id) => coreFeatures.find((f) => f.id === id);
