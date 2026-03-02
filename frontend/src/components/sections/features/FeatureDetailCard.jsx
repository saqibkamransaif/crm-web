import {
  FunnelIcon,
  BoltIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  StarIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import AnimatedSection from '../../common/AnimatedSection';

const iconMap = {
  FunnelIcon,
  BoltIcon,
  CalendarIcon: CalendarDaysIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  StarIcon,
};

const iconColorMap = {
  'lead-intake': 'bg-blue-500/10 text-blue-400',
  'ai-revenue-flow': 'bg-brand-500/10 text-brand-400',
  calendar: 'bg-emerald-500/10 text-emerald-400',
  pipeline: 'bg-violet-500/10 text-violet-400',
  'contracts-payments': 'bg-amber-500/10 text-amber-400',
  reputation: 'bg-accent-500/10 text-accent-400',
};

export default function FeatureDetailCard({ feature, index }) {
  const isEven = index % 2 === 0;
  const IconComponent = iconMap[feature.icon] || BoltIcon;
  const iconColorClass = iconColorMap[feature.id] || 'bg-brand-500/10 text-brand-400';

  const iconBlock = (
    <div className="flex items-center justify-center lg:justify-center">
      <div className="relative">
        {/* Outer glow ring */}
        <div
          className={`w-32 h-32 md:w-44 md:h-44 rounded-3xl flex items-center justify-center ${iconColorClass} border border-white/5`}
        >
          <IconComponent className="w-16 h-16 md:w-24 md:h-24" strokeWidth={1.2} />
        </div>
        {/* Decorative dot grid */}
        <div className="absolute -bottom-4 -right-4 w-20 h-20 opacity-20 grid grid-cols-4 gap-1.5">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-400" />
          ))}
        </div>
      </div>
    </div>
  );

  const textBlock = (
    <div className="flex flex-col justify-center">
      <p className="text-brand-400 text-sm font-semibold tracking-wider uppercase mb-3">
        {feature.tagline}
      </p>
      <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 leading-tight">
        {feature.title}
      </h3>
      <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-5">
        {feature.description}
      </p>
      <ul className="space-y-3">
        {feature.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <CheckCircleIcon
              className="w-5 h-5 text-brand-400 shrink-0 mt-0.5"
              strokeWidth={2}
            />
            <span className="text-gray-300 text-sm md:text-base">{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <AnimatedSection delay={0.1}>
      <div className="border-b border-surface-700 last:border-b-0 py-10 md:py-16">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center ${
            isEven ? '' : 'lg:[&>*:first-child]:order-2'
          }`}
        >
          {isEven ? (
            <>
              {textBlock}
              {iconBlock}
            </>
          ) : (
            <>
              {iconBlock}
              {textBlock}
            </>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}
