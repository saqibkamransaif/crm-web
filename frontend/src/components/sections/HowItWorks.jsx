import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';

const steps = [
  {
    number: 1,
    title: 'We Install the System',
    description:
      'Our team handles the full setup — integrations, workflows, AI configuration, and branding — in 24 hours. No technical knowledge required from you.',
  },
  {
    number: 2,
    title: 'Leads Come In Automatically',
    description:
      'Connect your ads, forms, and website. Every lead is captured instantly, logged in your inbox, and notified to your team in real time.',
  },
  {
    number: 3,
    title: 'AI Qualifies and Books',
    description:
      'Within 90 seconds of a lead coming in, our AI sends a personalized SMS, qualifies them through conversation, and books a call on your calendar.',
  },
  {
    number: 4,
    title: 'You Close and Get Paid',
    description:
      'Show up to pre-qualified appointments, send a contract from your phone, collect payment via Stripe, and trigger automated onboarding — all in one flow.',
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-surface-800">
      <div className="container-wide">
        <AnimatedSection>
          <SectionHeading
            label="How It Works"
            title="Live in 24 Hours. Automated Forever."
            subtitle="We do the heavy lifting so you can focus on closing deals and running your business."
            centered
          />
        </AnimatedSection>

        {/* Two-column: Steps on left, AI image on right */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-center">
          {/* Steps — takes 3 columns */}
          <div className="lg:col-span-3 relative">
            <div className="grid grid-cols-2 gap-4">
              {steps.map((step, index) => (
                <AnimatedSection key={step.number} delay={index * 0.12} animation="slideLeft">
                  <div className="flex gap-3 bg-surface-700/40 border border-surface-600 rounded-xl p-4 hover:border-brand-500/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300">
                    {/* Number badge */}
                    <div
                      className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{
                        background: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)',
                        boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
                      }}
                    >
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-white mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* AI image — subtle accent, takes 2 columns */}
          <AnimatedSection delay={0.3} animation="slideRight" className="lg:col-span-2 hidden lg:block">
            <div className="relative flex justify-center">
              <div
                className="absolute inset-0 rounded-2xl blur-2xl opacity-10 pointer-events-none"
                aria-hidden="true"
                style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.4), transparent 70%)' }}
              />
              <div className="relative bg-surface-800/40 rounded-2xl border border-surface-700/50 p-3 shadow-lg shadow-black/15 animate-float-delayed">
                <img
                  src="/images/ai-assistant.png"
                  alt="AI assistant automatically managing follow-ups, email campaigns, and deal updates"
                  className="w-full max-w-[220px] mx-auto rounded-xl opacity-75"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  aria-hidden="true"
                  style={{
                    background: 'linear-gradient(180deg, rgba(15,15,19,0.2) 0%, transparent 40%, rgba(15,15,19,0.3) 100%)',
                  }}
                />
                <p className="relative mt-2 text-center text-[10px] text-gray-600 font-medium">
                  AI handles follow-ups &amp; booking — 24/7
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
