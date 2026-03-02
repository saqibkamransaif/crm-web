import Button from '../common/Button';
import { BRAND } from '../../utils/constants';

export default function NicheHero({ niche }) {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-surface-900">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -15%, rgba(99,102,241,0.28), transparent)',
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative container-wide w-full pt-28 md:pt-36 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-brand-950/60 border border-brand-700/50 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse-slow" aria-hidden="true" />
            <span className="text-sm font-medium text-brand-300 tracking-wide">
              {niche.label}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight text-white mb-5">
            <span className="gradient-text">{niche.hero.headline}</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            {niche.hero.subheadline}
          </p>

          {/* CTA */}
          <Button variant="primary" size="lg" href={BRAND.bookingUrl}>
            {niche.hero.ctaText}
          </Button>

          {/* Trust line */}
          <p className="mt-8 text-sm text-gray-500">
            No long-term contracts &middot; Live in 24 hours &middot; Cancel anytime
          </p>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--color-surface-900, #0f0f13))',
        }}
      />
    </section>
  );
}
