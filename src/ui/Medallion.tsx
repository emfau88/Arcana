import './medallion.css';

/** The large numeral in an ornament medallion, drawn in code (G5: no image, no numeral in art). */
export function Medallion({ label, size = 'm', className = '' }: { label: string; size?: 's' | 'm' | 'l'; className?: string }) {
  return (
    <span className={`medallion medallion--${size} ${label.length > 2 ? 'medallion--long' : ''} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="medallion__ring">
        <circle cx="50" cy="50" r="46" />
        <circle cx="50" cy="50" r="39" strokeDasharray="1.5 3.5" />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="m50 2.5 1.6 4.1-1.6 1.9-1.6-1.9z" transform={`rotate(${i * 45} 50 50)`} />
        ))}
      </svg>
      <span className="medallion__label">{label}</span>
    </span>
  );
}
