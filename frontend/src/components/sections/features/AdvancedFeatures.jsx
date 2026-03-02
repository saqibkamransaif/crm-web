import { advancedFeatures } from '../../../data/features';
import SectionHeading from '../../common/SectionHeading';
import AnimatedSection from '../../common/AnimatedSection';

const accentColors = [
  'border-brand-500',
  'border-violet-500',
  'border-emerald-500',
  'border-accent-500',
  'border-blue-500',
];

export default function AdvancedFeatures() {
  return (
    <section className="section-padding bg-surface-800/30">
      <div className="container-wide">
        <AnimatedSection>
          <SectionHeading
            label="Advanced Features"
            title="Go Beyond Basic CRM"
            subtitle="Built-in intelligence and analytics that give you an unfair advantage over businesses still doing things manually."
          />
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {advancedFeatures.map((feature, index) => (
            <AnimatedSection key={feature.id} delay={index * 0.08}>
              <div
                className={`h-full bg-surface-800 border-t-2 ${
                  accentColors[index % accentColors.length]
                } border-l border-r border-b border-surface-600 rounded-2xl p-5 hover:bg-surface-700/50 transition-colors duration-300 group`}
              >
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-300 transition-colors duration-200">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
