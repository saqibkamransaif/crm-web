import { StarIcon } from '@heroicons/react/24/solid';
import { testimonials } from '../../data/testimonials';
import SectionHeading from '../common/SectionHeading';
import AnimatedSection from '../common/AnimatedSection';

function StarRating({ count }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-accent-500' : 'text-surface-600'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-surface-800">
      <div className="container-wide">
        <AnimatedSection>
          <SectionHeading
            label="Testimonials"
            title="Real Results from Real Businesses"
            centered
          />
          <p className="mt-3 text-center text-xs text-gray-600">
            (Placeholder testimonials)
          </p>
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} delay={index * 0.1}>
              <div className="h-full bg-surface-900 border border-surface-600 rounded-2xl p-5 flex flex-col gap-3 hover:border-brand-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300">
                {/* Stars */}
                <StarRating count={testimonial.stars} />

                {/* Quote */}
                <blockquote className="flex-1">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-surface-700">
                  {/* Avatar placeholder */}
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #6366f1, #818cf8)',
                    }}
                    aria-hidden="true"
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white leading-tight">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
