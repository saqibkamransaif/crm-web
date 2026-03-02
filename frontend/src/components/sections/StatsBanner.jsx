import AnimatedSection from '../common/AnimatedSection';
import AnimatedCounter from '../common/AnimatedCounter';

const stats = [
  {
    value: '24 Hours',
    label: 'To Go Live',
    description: 'System live in 24 hours. Onboarding call within 48.',
    countable: false,
  },
  {
    value: '$297',
    label: 'Per Month',
    description: 'Everything included. No hidden fees.',
    countable: true,
  },
  {
    value: '6-in-1',
    label: 'System',
    description: 'Six revenue tools unified in one platform.',
    countable: false,
  },
];

export default function StatsBanner() {
  return (
    <section className="section-padding bg-surface-900">
      <div className="container-wide">
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {stats.map((stat, index) => (
            <AnimatedSection key={stat.label} delay={index * 0.1}>
              <div className="relative bg-surface-800 border border-surface-600 rounded-xl p-5 sm:p-6 text-center group hover:border-brand-500/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-500/10 transition-all duration-300 overflow-hidden">
                {/* Subtle brand glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                  aria-hidden="true"
                  style={{
                    background:
                      'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.08), transparent)',
                  }}
                />

                {/* Accent top border line — expands on hover */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-brand-400 to-accent-500 rounded-full group-hover:w-24 transition-all duration-500" />

                <div className="relative">
                  <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                    {stat.countable ? (
                      <AnimatedCounter value={stat.value} duration={1.8} />
                    ) : (
                      stat.value
                    )}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white mb-1 sm:mb-2">
                    {stat.label}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed hidden sm:block">
                    {stat.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
