import {
  FunnelIcon,
  BoltIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';

const iconComponents = {
  FunnelIcon,
  BoltIcon,
  CalendarIcon: CalendarDaysIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  StarIcon,
};

export default function NicheFeatures({ features = [], nicheName = '' }) {
  return (
    <section className="section-padding bg-surface-800/40">
      <div className="container-wide">
        <AnimatedSection>
          <SectionHeading
            label="Features"
            title={`Key Features for ${nicheName}`}
            subtitle="The exact tools that power your automated revenue system."
          />
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, index) => {
            const IconComponent =
              iconComponents[feature.icon] ?? iconComponents.BoltIcon;

            return (
              <AnimatedSection key={feature.id} delay={0.1 + index * 0.08}>
                <div className="flex gap-4 bg-surface-800 border border-surface-600 rounded-2xl p-5 hover:border-brand-500/40 transition-colors duration-300 h-full">
                  <div className="flex-shrink-0">
                    <div className="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                      <IconComponent
                        className="w-5 h-5 text-brand-400"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {feature.tagline}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
