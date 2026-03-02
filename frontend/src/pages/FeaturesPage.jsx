import PageWrapper from '../components/layout/PageWrapper';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedSection from '../components/common/AnimatedSection';
import FeatureDetailCard from '../components/sections/features/FeatureDetailCard';
import AdvancedFeatures from '../components/sections/features/AdvancedFeatures';
import CtaBanner from '../components/sections/CtaBanner';
import { coreFeatures } from '../data/features';

export default function FeaturesPage() {
  return (
    <PageWrapper
      title="Features"
      description="Explore every tool AutoFlow CRM offers — AI-powered lead follow-up, calendar booking, visual pipeline, contracts, payments, and reputation automation all in one platform."
    >
      {/* Hero */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              label="Features"
              title={
                <>
                  Every Tool You Need to{' '}
                  <span className="gradient-text">Automate Revenue</span>
                </>
              }
              subtitle="AutoFlow is not a collection of tools bolted together. It is one fully integrated system — built from the ground up to take a lead from first contact to paid, signed client without manual effort from your team."
            />
          </AnimatedSection>

          {/* Quick feature nav pills */}
          <AnimatedSection delay={0.15}>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {coreFeatures.map((feature) => (
                <a
                  key={feature.id}
                  href={`#${feature.id}`}
                  className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-surface-700 border border-surface-600 text-gray-300 hover:border-brand-500 hover:text-white transition-colors duration-200"
                >
                  {feature.title}
                </a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Core Feature Detail Cards */}
      <section className="pb-8">
        <div className="container-wide">
          {coreFeatures.map((feature, index) => (
            <div key={feature.id} id={feature.id}>
              <FeatureDetailCard feature={feature} index={index} />
            </div>
          ))}
        </div>
      </section>

      {/* Advanced Features Grid */}
      <AdvancedFeatures />

      {/* CTA Banner */}
      <CtaBanner />
    </PageWrapper>
  );
}
