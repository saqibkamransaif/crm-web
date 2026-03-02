import { HomeIcon } from '@heroicons/react/24/outline';
import PageWrapper from '../components/layout/PageWrapper';
import Button from '../components/common/Button';

export default function NotFoundPage() {
  return (
    <PageWrapper
      title="Page Not Found"
      description="The page you're looking for doesn't exist."
    >
      <section className="min-h-screen bg-surface-900 flex items-center justify-center overflow-hidden relative">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(99,102,241,0.12), transparent)',
          }}
        />

        <div className="relative container-wide pt-32 pb-24 text-center">
          {/* 404 number */}
          <p
            className="text-[8rem] sm:text-[12rem] font-bold leading-none gradient-text select-none"
            aria-hidden="true"
          >
            404
          </p>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
            Page not found
          </h1>

          {/* Subtext */}
          <p className="text-gray-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
            The page you're looking for doesn't exist. It may have been moved,
            deleted, or the URL might be incorrect.
          </p>

          {/* CTA */}
          <Button variant="primary" size="lg" to="/">
            <HomeIcon className="w-5 h-5" aria-hidden="true" />
            Back to Home
          </Button>
        </div>
      </section>
    </PageWrapper>
  );
}
