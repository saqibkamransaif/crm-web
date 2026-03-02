import TiltCard from './TiltCard';

export default function Card({ children, className = '', hover = true }) {
  const baseClasses = `bg-surface-800 border border-surface-600 rounded-2xl p-6 ${
    hover
      ? 'hover:border-brand-500/50 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300'
      : ''
  } ${className}`;

  if (hover) {
    return (
      <TiltCard className={baseClasses}>
        {children}
      </TiltCard>
    );
  }

  return (
    <div className={baseClasses}>
      {children}
    </div>
  );
}
