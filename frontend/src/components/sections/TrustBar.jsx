const industries = [
  { label: 'Dental' },
  { label: 'Legal' },
  { label: 'Construction' },
  { label: 'Cleaning' },
  { label: 'Roofing' },
  { label: 'HVAC' },
  { label: 'Med Spas' },
  { label: 'Plumbing' },
];

// Double the list for seamless infinite scroll
const doubled = [...industries, ...industries];

export default function TrustBar() {
  return (
    <section className="bg-surface-800 border-y border-surface-600 py-6 overflow-hidden">
      <div className="container-wide">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <p className="text-sm text-gray-500 whitespace-nowrap shrink-0">
            Trusted by service businesses in
          </p>

          {/* Divider (desktop only) */}
          <div className="hidden sm:block w-px h-5 bg-surface-600 shrink-0" aria-hidden="true" />

          {/* Marquee scroll */}
          <div className="relative overflow-hidden flex-1 mask-fade">
            <div className="flex gap-3 animate-marquee w-max">
              {doubled.map((industry, i) => (
                <span
                  key={`${industry.label}-${i}`}
                  className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-surface-700 border border-surface-600 text-gray-400 tracking-wide whitespace-nowrap hover:border-brand-500/40 hover:text-brand-300 transition-colors duration-200"
                >
                  {industry.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
