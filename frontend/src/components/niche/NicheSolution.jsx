import { CheckCircleIcon } from '@heroicons/react/24/outline';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';

export default function NicheSolution({ solutions = [] }) {
  return (
    <section className="section-padding bg-surface-800/40">
      <div className="container-wide">
        <AnimatedSection>
          <SectionHeading
            label="The Fix"
            title="Here's How We Fix It"
            subtitle="AutoFlow replaces every manual bottleneck with a system that runs 24/7 — without you."
          />
        </AnimatedSection>

        <div className="mt-10 space-y-3">
          {solutions.map((item, index) => (
            <AnimatedSection key={index} delay={0.1 + index * 0.08}>
              <div className="flex gap-4 bg-surface-800 border border-surface-600 rounded-2xl p-4 sm:p-5 hover:border-brand-500/40 transition-colors duration-300">
                <div className="flex-shrink-0 mt-0.5">
                  <CheckCircleIcon
                    className="w-6 h-6 text-green-400"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  {/* Problem — dimmed / struck */}
                  <p className="text-sm text-gray-500 line-through mb-1">
                    {item.painPointTitle}
                  </p>
                  {/* Solution — highlighted */}
                  <p className="text-base text-gray-200 leading-relaxed">
                    {item.solution}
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
