import { Link } from 'react-router-dom';
import {
  ScaleIcon,
  BuildingOffice2Icon,
  SparklesIcon,
  ArrowRightIcon,
  HomeModernIcon,
  WrenchScrewdriverIcon,
  HeartIcon,
  BoltIcon,
} from '@heroicons/react/24/outline';
import PageWrapper from '../components/layout/PageWrapper';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedSection from '../components/common/AnimatedSection';
import Card from '../components/common/Card';
import CtaBanner from '../components/sections/CtaBanner';
import { niches } from '../data/niches';

const iconMap = {
  tooth: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-8 h-8"
      aria-hidden="true"
    >
      <path d="M12 2C9.5 2 7 3.5 6 6c-.5 1.5-.5 3 0 4.5L7.5 19c.3 1.1 1.3 2 2.5 2s2.2-.9 2.5-2l.5-2 .5 2c.3 1.1 1.3 2 2.5 2s2.2-.9 2.5-2L19.5 10.5c.5-1.5.5-3 0-4.5C18.5 3.5 16 2 13.5 2H12z" />
    </svg>
  ),
  scale: () => <ScaleIcon className="w-8 h-8" aria-hidden="true" />,
  building: () => <BuildingOffice2Icon className="w-8 h-8" aria-hidden="true" />,
  sparkles: () => <SparklesIcon className="w-8 h-8" aria-hidden="true" />,
  home: () => <HomeModernIcon className="w-8 h-8" aria-hidden="true" />,
  wrench: () => <WrenchScrewdriverIcon className="w-8 h-8" aria-hidden="true" />,
  heart: () => <HeartIcon className="w-8 h-8" aria-hidden="true" />,
  bolt: () => <BoltIcon className="w-8 h-8" aria-hidden="true" />,
};

const colorMap = {
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  indigo: 'bg-brand-500/10 text-brand-400 border-brand-500/20',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  green: 'bg-green-500/10 text-green-400 border-green-500/20',
  red: 'bg-red-500/10 text-red-400 border-red-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  pink: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  sky: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
};

export default function SolutionsPage() {
  return (
    <PageWrapper
      title="Solutions"
      description="AutoFlow CRM built for service businesses — dental, legal, construction, janitorial, roofing, HVAC, med spas, and plumbing."
    >
      {/* Hero — two column with team image */}
      <section className="relative bg-surface-900 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(99,102,241,0.25), transparent)',
          }}
        />
        <div className="relative container-wide pt-28 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text */}
            <AnimatedSection>
              <SectionHeading
                label="Solutions"
                title="Built for Service Businesses That Want More Revenue, Less Manual Work"
                subtitle="Select your industry below and see exactly how AutoFlow automates your lead-to-payment pipeline."
                centered={false}
              />
            </AnimatedSection>

            {/* Team image — subtle accent beside text */}
            <AnimatedSection delay={0.15} className="hidden lg:block">
              <div className="relative flex justify-center">
                <div
                  className="absolute inset-0 rounded-2xl blur-2xl opacity-10 pointer-events-none"
                  aria-hidden="true"
                  style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.3), transparent 70%)' }}
                />
                <div className="relative bg-surface-800/40 rounded-2xl border border-surface-700/50 p-3 shadow-lg shadow-black/15">
                  <img
                    src="/images/team-collaboration.png"
                    alt="Team collaborating on CRM workflows and automation"
                    className="w-full max-w-[260px] mx-auto rounded-xl opacity-75"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    aria-hidden="true"
                    style={{
                      background: 'linear-gradient(135deg, rgba(15,15,19,0.25) 0%, transparent 50%, rgba(15,15,19,0.3) 100%)',
                    }}
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Niche cards grid */}
      <section className="section-padding bg-surface-900">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 lg:gap-6">
            {niches.map((niche, index) => {
              const IconComponent = iconMap[niche.icon] ?? iconMap.sparkles;
              const iconColorClass = colorMap[niche.color] ?? colorMap.indigo;

              return (
                <AnimatedSection key={niche.slug} delay={index * 0.1}>
                  <Card className="h-full flex flex-col group" hover>
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`flex-shrink-0 w-14 h-14 rounded-xl border flex items-center justify-center ${iconColorClass}`}
                      >
                        <IconComponent />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {niche.label}
                        </h3>
                        <p className="mt-1 text-gray-400 text-sm leading-relaxed">
                          {niche.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-surface-600">
                      <Link
                        to={`/solutions/${niche.slug}`}
                        className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-semibold text-sm transition-colors duration-200 group/link"
                        aria-label={`See how AutoFlow works for ${niche.label}`}
                      >
                        See How It Works
                        <ArrowRightIcon className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Don't see your industry */}
          <AnimatedSection delay={0.4}>
            <div className="mt-8 text-center">
              <p className="text-gray-400 text-base">
                Don't see your industry?{' '}
                <Link
                  to="/contact"
                  className="text-brand-400 hover:text-brand-300 font-semibold underline underline-offset-4 transition-colors duration-200"
                >
                  Get in touch
                </Link>{' '}
                — AutoFlow works for any service business.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CtaBanner />
    </PageWrapper>
  );
}
