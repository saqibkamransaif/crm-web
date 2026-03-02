import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Button from '../common/Button';
import AnimatedSection from '../common/AnimatedSection';
import { BRAND } from '../../utils/constants';

export default function NicheCtaFooter({ cta }) {
  if (!cta) return null;

  return (
    <section className="section-padding bg-surface-900">
      <div className="container-wide">
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-surface-800 border border-brand-700/50 glow-indigo px-6 py-10 md:px-12 md:py-14 text-center">
            {/* Decorative blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              <div className="absolute -top-20 -left-20 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <span className="inline-block text-brand-400 text-sm font-semibold tracking-wider uppercase mb-4">
                Get Started Today
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-4">
                {cta.headline}
              </h2>

              {cta.subtext && (
                <p className="text-base text-gray-400 max-w-2xl mx-auto mb-8">
                  {cta.subtext}
                </p>
              )}

              <Button variant="primary" size="lg" href={BRAND.bookingUrl}>
                {cta.buttonText}
                <ArrowRightIcon className="w-5 h-5" aria-hidden="true" />
              </Button>

              <p className="mt-6 text-sm text-gray-500">
                No long-term contracts &middot; Live in 24 hours &middot; Cancel anytime
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
