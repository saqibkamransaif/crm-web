import AnimatedSection from '../common/AnimatedSection';

export default function NicheScenario({ scenario }) {
  if (!scenario) return null;

  return (
    <section className="section-padding bg-surface-900">
      <div className="container-wide">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="inline-block text-brand-400 text-sm font-semibold tracking-wider uppercase mb-3">
              A Day in the Life
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
              {scenario.title}
            </h2>
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto relative">
          {/* Vertical connecting line */}
          <div
            className="absolute left-5 top-6 bottom-6 w-0.5 bg-gradient-to-b from-brand-500 via-brand-600 to-brand-900"
            aria-hidden="true"
          />

          <ol className="relative space-y-4">
            {scenario.steps.map((step, index) => (
              <AnimatedSection key={index} delay={0.1 + index * 0.1}>
                <li className="flex items-start gap-5">
                  {/* Step number bubble */}
                  <div
                    className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 border-2 border-brand-400 flex items-center justify-center shadow-lg shadow-brand-900/50"
                    aria-hidden="true"
                  >
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>

                  {/* Step content */}
                  <div className="flex-1 bg-surface-800 border border-surface-600 rounded-xl p-4 hover:border-brand-500/30 transition-colors duration-300 mt-0.5">
                    <p className="text-gray-300 text-sm leading-relaxed">{step}</p>
                  </div>
                </li>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
