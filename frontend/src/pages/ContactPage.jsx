import { useState } from 'react';
import { EnvelopeIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';
import PageWrapper from '../components/layout/PageWrapper';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedSection from '../components/common/AnimatedSection';
import Button from '../components/common/Button';
import { BRAND } from '../utils/constants';

const businessTypeOptions = [
  { value: '', label: 'Select your business type' },
  { value: 'dental', label: 'Dental Practice' },
  { value: 'legal', label: 'Law Firm' },
  { value: 'construction', label: 'Commercial Construction' },
  { value: 'janitorial', label: 'Janitorial / Cleaning' },
  { value: 'other', label: 'Other' },
];

const inputBase =
  'w-full bg-surface-700 border border-surface-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors duration-200 text-sm';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission handled by backend integration
  };

  return (
    <PageWrapper
      title="Contact"
      description="Book a free demo or send us a message. We'll get your revenue system live in 24 hours."
    >
      {/* Hero */}
      <section className="relative bg-surface-900 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 70% 45% at 50% -10%, rgba(99,102,241,0.22), transparent)',
          }}
        />
        <div className="relative container-wide pt-28 pb-10 text-center">
          <AnimatedSection>
            <SectionHeading
              label="Contact Us"
              title="Let's Get You Automated"
              subtitle="Book a free 30-minute demo or drop us a message — we'll show you exactly how AutoFlow works for your business."
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Two-column layout */}
      <section className="section-padding bg-surface-900">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

            {/* Left — Calendly + contact info */}
            <AnimatedSection delay={0.1}>
              <div>
                <h2 className="text-2xl font-bold text-white mb-3">
                  Book Your Free Demo
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Choose a time that works for you. In 30 minutes we'll walk you
                  through the full AutoFlow system, answer every question, and show
                  you a live demo tailored to your industry.
                </p>

                {/* Calendly placeholder */}
                <div
                  className="bg-surface-800 border border-surface-600 rounded-2xl flex flex-col items-center justify-center gap-3 py-12 px-6 text-center mb-6"
                  aria-label="Calendly booking widget placeholder"
                >
                  <CalendarDaysIcon
                    className="w-12 h-12 text-brand-400"
                    aria-hidden="true"
                  />
                  <p className="text-gray-400 text-sm font-medium">
                    Calendly widget will be embedded here
                  </p>
                  <Button variant="secondary" size="sm" href={BRAND.bookingUrl}>
                    Book via External Link
                  </Button>
                </div>

                {/* Contact email */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <EnvelopeIcon className="w-5 h-5 text-brand-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">
                      Email us directly
                    </p>
                    <a
                      href={`mailto:${BRAND.contactEmail}`}
                      className="text-brand-400 hover:text-brand-300 font-semibold text-sm transition-colors duration-200"
                    >
                      {BRAND.contactEmail}
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Right — Contact form */}
            <AnimatedSection delay={0.2}>
              <div className="bg-surface-800 border border-surface-600 rounded-2xl p-5 md:p-7">
                <h2 className="text-xl font-bold text-white mb-6">
                  Send Us a Message
                </h2>

                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300 mb-1.5"
                      >
                        Name <span className="text-red-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className={inputBase}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-1.5"
                      >
                        Email <span className="text-red-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputBase}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-300 mb-1.5"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputBase}
                      />
                    </div>

                    {/* Business Type */}
                    <div>
                      <label
                        htmlFor="businessType"
                        className="block text-sm font-medium text-gray-300 mb-1.5"
                      >
                        Business Type
                      </label>
                      <select
                        id="businessType"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        className={`${inputBase} appearance-none`}
                      >
                        {businessTypeOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-300 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your business and what you'd like to automate..."
                        value={formData.message}
                        onChange={handleChange}
                        className={`${inputBase} resize-none`}
                      />
                    </div>

                    <Button
                      variant="primary"
                      size="md"
                      onClick={handleSubmit}
                      className="w-full justify-center"
                    >
                      Send Message
                    </Button>
                  </div>
                </form>

                <p className="mt-4 text-xs text-gray-500 text-center">
                  We typically respond within a few hours on business days.
                </p>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
