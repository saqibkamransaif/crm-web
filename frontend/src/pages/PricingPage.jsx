import { ShieldCheckIcon, CalendarDaysIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import PageWrapper from '../components/layout/PageWrapper';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedSection from '../components/common/AnimatedSection';
import PricingCard from '../components/sections/pricing/PricingCard';
import FaqAccordion from '../components/sections/pricing/FaqAccordion';
import CtaBanner from '../components/sections/CtaBanner';
import { faqs } from '../data/faqs';

const guaranteeBadges = [
  {
    icon: ShieldCheckIcon,
    label: '24-hour setup',
  },
  {
    icon: ArrowPathIcon,
    label: 'Month-to-month billing',
  },
  {
    icon: CalendarDaysIcon,
    label: 'Cancel anytime',
  },
];

export default function PricingPage() {
  return (
    <PageWrapper
      title="Pricing"
      description="AutoFlow CRM pricing — System Only at $297/month or System + Account Manager at $997/month. $497 one-time setup fee. No long-term contracts."
    >
      {/* Hero */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              label="Pricing"
              title={
                <>
                  Simple,{' '}
                  <span className="gradient-text">Honest Pricing</span>
                </>
              }
              subtitle="Two plans. No hidden fees. Choose the system alone, or let us run it for you."
            />
          </AnimatedSection>

          {/* Guarantee badges */}
          <AnimatedSection delay={0.15}>
            <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
              {guaranteeBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-700 border border-surface-600 text-gray-400 text-xs sm:text-sm"
                >
                  <Icon className="w-4 h-4 text-brand-400 shrink-0" strokeWidth={2} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="pb-14">
        <div className="container-wide">
          <AnimatedSection delay={0.1}>
            <PricingCard />
          </AnimatedSection>

          {/* Reassurance line */}
          <AnimatedSection delay={0.2}>
            <p className="mt-8 text-center text-gray-500 text-sm">
              24-hour setup. Month-to-month. Cancel anytime with 30 days notice.{' '}
              <span className="text-gray-400">No long-term contracts. You own your data.</span>
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-surface-800/20">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              label="FAQ"
              title="Common Questions"
              subtitle="Everything you need to know before getting started."
              className="mb-10"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="max-w-3xl mx-auto">
              <FaqAccordion items={faqs} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Banner */}
      <CtaBanner />
    </PageWrapper>
  );
}
