import { SYSTEM_FLOW } from '../../utils/constants';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';

export default function SystemFlowDiagram() {
  return (
    <section className="section-padding bg-surface-900 relative overflow-hidden">
      {/* Subtle background flow image — decorative only */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <img
          src="/images/automation-flow.png"
          alt=""
          className="w-full max-w-4xl opacity-[0.04] blur-[1px]"
          loading="lazy"
        />
      </div>
      <div className="container-wide relative">
        <AnimatedSection>
          <SectionHeading
            label="The System"
            title="Your Revenue Engine — End to End"
            subtitle="Every step is automated. Every handoff is instant. No manual work required."
            centered
          />
        </AnimatedSection>

        {/* Desktop: horizontal flow */}
        <AnimatedSection delay={0.2}>
          <div className="mt-10 hidden md:flex items-start justify-center gap-0 overflow-visible pb-4">
            {SYSTEM_FLOW.map((item, index) => (
              <div key={item.step} className="flex items-start shrink-0">
                {/* Step pill */}
                <div className="flex flex-col items-center w-36 lg:w-40">
                  {/* Step number + label pill */}
                  <div
                    className="relative w-full rounded-xl border px-3 py-3 text-center"
                    style={{
                      background: 'rgba(24,24,31,0.8)',
                      borderColor:
                        index === 0
                          ? 'rgba(99,102,241,0.6)'
                          : index === SYSTEM_FLOW.length - 1
                          ? 'rgba(249,115,22,0.5)'
                          : 'rgba(46,46,61,1)',
                    }}
                  >
                    <span
                      className="inline-block w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center mb-1.5"
                      style={{
                        background:
                          index === 0 || index === SYSTEM_FLOW.length - 1
                            ? 'linear-gradient(135deg, #6366f1, #818cf8)'
                            : '#2e2e3d',
                        color: 'white',
                      }}
                    >
                      {item.step}
                    </span>
                    <p className="text-xs font-semibold text-white leading-tight mb-1">
                      {item.label}
                    </p>
                    <p className="text-[10px] text-gray-500 leading-snug">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Arrow connector (not after last item) */}
                {index < SYSTEM_FLOW.length - 1 && (
                  <div className="flex items-start pt-5 px-1 shrink-0" aria-hidden="true">
                    <svg viewBox="0 0 24 10" className="w-6 h-4 text-brand-700/60">
                      <path
                        d="M0 5 H20 M15 1 L20 5 L15 9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile: vertical stack */}
          <div className="mt-8 md:hidden flex flex-col gap-2">
            {SYSTEM_FLOW.map((item, index) => (
              <div key={item.step} className="flex flex-col items-center">
                <div className="w-full max-w-sm bg-surface-800 border border-surface-600 rounded-xl px-3 py-3 flex items-start gap-3">
                  {/* Step badge */}
                  <div
                    className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #6366f1, #818cf8)',
                    }}
                  >
                    {item.step}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                  </div>
                </div>

                {/* Down arrow between items */}
                {index < SYSTEM_FLOW.length - 1 && (
                  <div className="text-brand-700/60 my-1" aria-hidden="true">
                    <svg viewBox="0 0 10 20" className="w-3 h-5">
                      <path
                        d="M5 0 V16 M1 12 L5 17 L9 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Bottom note */}
        <AnimatedSection delay={0.35}>
          <p className="mt-8 text-center text-xs text-gray-600">
            All 8 steps run automatically. You only step in to close the deal.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
