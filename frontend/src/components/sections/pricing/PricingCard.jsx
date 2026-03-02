import { CheckCircleIcon, ShieldCheckIcon, UserIcon } from '@heroicons/react/24/outline';
import { BRAND, PRICING } from '../../../utils/constants';
import Button from '../../common/Button';

const systemFeatures = [
  'Multi-source lead capture (ads, forms, landing pages)',
  'AI-powered SMS & email follow-up — fully automated bots',
  'AI chat conversations — no human involvement',
  'Calendar booking with automated reminders',
  'Visual drag-and-drop pipeline tracking',
  'Contracts with e-signatures',
  'Stripe payment integration',
  'Review automation (Google & Facebook)',
  'ROI dashboard with real-time reporting',
  '250+ integrations (QuickBooks, Zapier, Google Workspace)',
  '24-hour setup — live by tomorrow',
  'Onboarding call within 48 hours',
];

const managedExtras = [
  'Dedicated full-time account manager',
  'Campaign optimization & management',
  'Pipeline management & lead follow-up oversight',
  'Monthly strategy calls',
  'Priority support',
  'Performance reporting & recommendations',
];

export default function PricingCard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto items-start">

      {/* ── Plan 1: System Only ── */}
      <div className="flex flex-col bg-surface-800 border border-surface-600 rounded-3xl overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-surface-600 to-brand-600" />

        <div className="px-5 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-10 flex flex-col flex-1">
          {/* Plan label */}
          <p className="text-brand-400 text-xs font-semibold tracking-wider uppercase mb-3">
            System Only
          </p>

          {/* Price */}
          <div className="flex items-end gap-2 mb-1">
            <span className="text-4xl sm:text-6xl font-bold text-white leading-none">
              {PRICING.symbol}{PRICING.system.monthly}
            </span>
            <span className="text-gray-400 text-base sm:text-lg mb-1 sm:mb-2">/month</span>
          </div>

          {/* Setup fee */}
          <p className="text-gray-500 text-sm mb-2">
            + {PRICING.symbol}{PRICING.system.setup} one-time setup fee
          </p>

          {/* Clarification */}
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The full automation platform — AI bots handle all email and chat
            conversations. You manage and run the system yourself.
          </p>

          {/* Divider */}
          <div className="border-t border-surface-600 mb-6" />

          {/* Features */}
          <p className="text-white font-semibold text-sm mb-4">What's included:</p>
          <ul className="space-y-3 mb-8 flex-1">
            {systemFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircleIcon
                  className="w-4.5 h-4.5 text-brand-400 shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <span className="text-gray-400 text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Button
            variant="ghost"
            size="md"
            href={BRAND.bookingUrl}
            className="w-full justify-center"
          >
            Get Started — System Only
          </Button>
        </div>
      </div>

      {/* ── Plan 2: System + Account Manager ── */}
      <div className="flex flex-col bg-surface-800 border-2 border-brand-500 rounded-3xl overflow-hidden glow-indigo">
        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-brand-400 via-brand-500 to-violet-500" />

        <div className="px-5 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-10 flex flex-col flex-1">
          {/* Recommended badge + plan label row */}
          <div className="flex items-center justify-between mb-3">
            <p className="text-brand-400 text-xs font-semibold tracking-wider uppercase">
              System + Account Manager
            </p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent-500/15 border border-accent-500/40 text-accent-400 shrink-0">
              <ShieldCheckIcon className="w-3.5 h-3.5" />
              Recommended
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-2 mb-1">
            <span className="text-4xl sm:text-6xl font-bold text-white leading-none">
              {PRICING.symbol}{PRICING.managed.monthly}
            </span>
            <span className="text-gray-400 text-base sm:text-lg mb-1 sm:mb-2">/month</span>
          </div>

          {/* Setup fee + everything-included note */}
          <p className="text-gray-500 text-sm mb-1">
            + {PRICING.symbol}{PRICING.managed.setup} one-time setup fee
          </p>
          <p className="text-accent-400 text-xs font-medium mb-2">
            Platform included — this is your total monthly cost
          </p>

          {/* Clarification */}
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Everything in System Only, plus a dedicated full-time account manager
            who runs the platform for you — optimizing campaigns, managing your
            pipeline, and reporting back every month.
          </p>

          {/* Divider */}
          <div className="border-t border-surface-600 mb-6" />

          {/* System features */}
          <p className="text-white font-semibold text-sm mb-4">Everything in System Only, plus:</p>
          <ul className="space-y-3 mb-4">
            {managedExtras.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <UserIcon
                  className="w-4.5 h-4.5 text-accent-400 shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <span className="text-gray-300 text-sm font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          {/* All system features too */}
          <ul className="space-y-3 mb-8 flex-1">
            {systemFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircleIcon
                  className="w-4.5 h-4.5 text-brand-400 shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <span className="text-gray-400 text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Button
            variant="primary"
            size="md"
            href={BRAND.bookingUrl}
            className="w-full justify-center"
          >
            Get Started — Fully Managed
          </Button>
        </div>
      </div>

    </div>
  );
}
