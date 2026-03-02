import { motion } from 'framer-motion';
import { BRAND } from '../../utils/constants';
import Button from '../common/Button';
import FloatingParticles from '../common/FloatingParticles';
import CursorGlow from '../common/CursorGlow';
import MagneticButton from '../common/MagneticButton';

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-surface-900">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 pointer-events-none animate-gradient-shift"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.3), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(167,139,250,0.1), transparent)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Floating particles */}
      <FloatingParticles count={25} />

      {/* Cursor-following glow */}
      <CursorGlow />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Morphing blob accents */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 morph-blob pointer-events-none opacity-20"
        aria-hidden="true"
        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 morph-blob pointer-events-none opacity-15"
        aria-hidden="true"
        style={{ background: 'linear-gradient(135deg, #f97316, #fb923c)', animationDelay: '4s' }}
      />

      <div className="relative container-wide w-full pt-24 md:pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Text column */}
          <div className="text-center lg:text-left">
            {/* Eyebrow badge — fade in */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-brand-950/60 border border-brand-700/50 rounded-full px-4 py-1.5 mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse-slow" />
              <span className="text-sm font-medium text-brand-300 tracking-wide">
                Fully Automated Revenue System
              </span>
            </motion.div>

            {/* Main headline — line-by-line staggered reveal */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-white mb-5">
              <motion.span
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Automate Your Leads.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="block gradient-text"
              >
                Book More Calls.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Close More Deals.
              </motion.span>
            </h1>

            {/* Subheadline — fade in */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {BRAND.tagline}
            </motion.p>

            {/* CTA buttons — magnetic + staggered */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <MagneticButton>
                <Button
                  variant="primary"
                  size="lg"
                  href={BRAND.bookingUrl}
                >
                  Book a Free Demo
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button
                  variant="ghost"
                  size="lg"
                  to="/features"
                >
                  See How It Works
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Social proof line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="mt-6 text-sm text-gray-500"
            >
              No long-term contracts &middot; Live in 24 hours &middot; Cancel anytime
            </motion.p>
          </div>

          {/* Image column — subtle accent with float animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex justify-center"
          >
            <div
              className="absolute inset-0 rounded-2xl blur-2xl opacity-15 pointer-events-none animate-glow-pulse"
              aria-hidden="true"
              style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.4), transparent 70%)' }}
            />
            <div className="relative bg-surface-800/50 rounded-2xl border border-surface-700/60 p-3 shadow-xl shadow-black/20 animate-float">
              <img
                src="/images/before-after-desk.png"
                alt="Before and after: from manual chaos to an organized automated CRM dashboard"
                className="w-full max-w-sm rounded-xl opacity-80"
                loading="eager"
              />
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                aria-hidden="true"
                style={{
                  background: 'linear-gradient(135deg, rgba(15,15,19,0.3) 0%, rgba(15,15,19,0.15) 50%, rgba(15,15,19,0.35) 100%)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade-out into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--color-surface-900, #0f0f13))',
        }}
      />
    </section>
  );
}
