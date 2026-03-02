import { Link } from 'react-router-dom';
import {
  FunnelIcon,
  BoltIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import { coreFeatures } from '../../data/features';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';

const iconMap = {
  FunnelIcon,
  BoltIcon,
  CalendarIcon: CalendarDaysIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  StarIcon,
};

export default function FeaturesGrid() {
  return (
    <section className="section-padding bg-surface-900">
      <div className="container-wide">
        <AnimatedSection>
          <SectionHeading
            label="Features"
            title="Everything You Need to Automate Revenue"
            subtitle="Six tightly integrated tools that work together so you never lose a lead, miss an appointment, or wait on a payment again."
            centered
          />
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {coreFeatures.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || BoltIcon;

            return (
              <AnimatedSection key={feature.id} delay={index * 0.08}>
                <Link
                  to="/features"
                  className="group block h-full bg-surface-800 border border-surface-600 rounded-xl p-5 hover:border-brand-500/50 transition-all duration-300 hover:-translate-y-1"
                  aria-label={`Learn more about ${feature.title}`}
                >
                  {/* Icon area */}
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-brand-950/60 border border-brand-800/50 mb-4 group-hover:bg-brand-900/60 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-brand-400" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-brand-300 transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {feature.tagline}
                  </p>

                  {/* Subtle arrow indicator */}
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span>Learn more</span>
                    <svg
                      className="w-3 h-3 translate-x-0 group-hover:translate-x-0.5 transition-transform duration-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
