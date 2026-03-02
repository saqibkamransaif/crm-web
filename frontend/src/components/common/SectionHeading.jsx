export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
  className = '',
}) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {label && (
        <span className="inline-block text-brand-400 text-sm font-semibold tracking-wider uppercase mb-3">
          {label}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-gray-400 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
