import { XCircleIcon } from '@heroicons/react/24/outline';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';

export default function NichePainPoints({ painPoints = [], label = '' }) {
  return (
    <section className="section-padding bg-surface-900">
      <div className="container-wide">
        <AnimatedSection>
          <SectionHeading
            label={label}
            title="Sound Familiar?"
            subtitle="If any of these describe your business, AutoFlow was built to solve exactly this."
          />
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {painPoints.map((point, index) => (
            <AnimatedSection key={index} delay={0.1 + index * 0.08}>
              <div className="flex gap-3 bg-surface-800 border border-surface-600 rounded-2xl p-4 sm:p-5 hover:border-red-500/30 transition-colors duration-300">
                <div className="flex-shrink-0 mt-0.5">
                  <XCircleIcon
                    className="w-6 h-6 text-red-400"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1 leading-snug">
                    {point.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {point.description}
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
