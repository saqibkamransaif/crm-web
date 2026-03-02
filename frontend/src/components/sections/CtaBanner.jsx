import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { BRAND } from '../../utils/constants';
import Button from '../common/Button';
import AnimatedSection from '../common/AnimatedSection';

export default function CtaBanner({
  headline = 'Ready to Automate Your Revenue?',
  subtext = "One flat monthly price. No long-term contracts. A dedicated team that sets everything up for you — leads, follow-up, booking, payments, and reviews — all automated.",
  buttonText = 'Book Your Free Demo',
  buttonHref = BRAND.bookingUrl,
}) {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-surface-800 border border-brand-700/50 glow-indigo px-6 py-10 md:px-12 md:py-14 text-center">
            {/* Animated decorative blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              <div className="absolute -top-20 -left-20 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl morph-blob" />
              <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl morph-blob" style={{ animationDelay: '4s' }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl animate-glow-pulse" />
            </div>

            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-4">
                <span className="gradient-text">{headline}</span>
              </h2>

              {subtext && (
                <p className="text-base text-gray-400 max-w-2xl mx-auto mb-8">
                  {subtext}
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="primary" size="lg" href={buttonHref}>
                  {buttonText}
                  <ArrowRightIcon className="w-5 h-5" aria-hidden="true" />
                </Button>
                <Button variant="ghost" size="lg" to="/pricing">
                  See Pricing
                </Button>
              </div>

              <p className="mt-6 text-sm text-gray-600">
                No commitment required &middot; Live in 24 hours
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
