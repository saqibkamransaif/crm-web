import { PRICING } from '../../utils/constants';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';
import Button from '../common/Button';
import { CheckIcon } from '@heroicons/react/24/solid';

const TIERS = [
  {
    key: 'system',
    label: 'System Only',
    badge: null,
    description: 'AI bots handle everything — you stay in control.',
    monthly: PRICING.system.monthly,
    setup: PRICING.system.setup,
    highlights: [
      'Full automation platform',
      'AI-powered lead qualification',
      'Unlimited contacts & conversations',
      'Calendar, contracts & payments',
      'Reputation engine included',
    ],
  },
  {
    key: 'managed',
    label: 'System + Account Manager',
    badge: 'Done For You',
    description: 'A dedicated human account manager runs it for you.',
    monthly: PRICING.managed.monthly,
    setup: PRICING.managed.setup,
    highlights: [
      'Everything in System Only',
      'Dedicated account manager',
      'Ongoing optimisation & reporting',
      'Priority onboarding & support',
      'Strategy calls included',
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="section-padding bg-surface-900 relative overflow-hidden">
      {/* Background morph blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/10 morph-blob pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/5 morph-blob pointer-events-none" aria-hidden="true" style={{ animationDelay: '4s' }} />
      <div className="container-wide relative">
        <AnimatedSection>
          <SectionHeading
            label="Pricing"
            title="Two Ways to Run Your System"
            subtitle="Pick the plan that fits how hands-on you want to be. Either way, the full platform is included."
            centered
          />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {TIERS.map((tier, index) => {
              const isManaged = tier.key === 'managed';
              return (
                <div
                  key={tier.key}
                  className={[
                    'relative bg-surface-800 rounded-2xl p-5 sm:p-7 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-xl',
                    isManaged
                      ? 'border border-brand-600/60 hover:shadow-brand-500/15'
                      : 'border border-surface-700 hover:border-surface-600 hover:shadow-black/20',
                  ].join(' ')}
                  style={
                    isManaged
                      ? { boxShadow: '0 0 60px rgba(99, 102, 241, 0.14)' }
                      : { boxShadow: '0 0 30px rgba(99, 102, 241, 0.05)' }
                  }
                >
                  {/* Top glow line — only on highlighted card */}
                  {isManaged && (
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent, rgba(99,102,241,0.85), transparent)',
                      }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Badge */}
                  {tier.badge && (
                    <div className="mb-4">
                      <span className="inline-block bg-brand-500/15 border border-brand-500/40 text-brand-300 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
                        {tier.badge}
                      </span>
                    </div>
                  )}

                  {/* Tier label */}
                  <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-2">
                    {tier.label}
                  </p>

                  {/* Price */}
                  <div className="flex items-end gap-1 mb-1">
                    <span className="text-4xl font-bold text-white leading-none">
                      {PRICING.symbol}{tier.monthly.toLocaleString()}
                    </span>
                    <span className="text-gray-500 text-sm font-medium pb-0.5">/month</span>
                  </div>

                  {/* Setup fee */}
                  <p className="text-xs text-gray-500 mb-1">
                    +{' '}
                    <span className="text-gray-400 font-medium">
                      {PRICING.symbol}{tier.setup.toLocaleString()} one-time setup
                    </span>
                  </p>

                  {/* Description */}
                  <p className="text-sm text-gray-400 mt-3 mb-6 leading-relaxed">
                    {tier.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-8 flex-1" role="list">
                    {tier.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon
                          className={[
                            'w-4 h-4 mt-0.5 shrink-0',
                            isManaged ? 'text-brand-400' : 'text-gray-500',
                          ].join(' ')}
                          aria-hidden="true"
                        />
                        <span className="text-sm text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Shared footnote + CTA */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-6">
              Both plans include every feature — no upsells, no per-seat fees.
              <br className="hidden sm:block" />
              No long-term contracts &middot; Cancel anytime.
            </p>
            <Button variant="primary" size="lg" to="/pricing">
              See Full Pricing &amp; What's Included
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
