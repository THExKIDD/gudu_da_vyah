import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RoyalSpinnerBackdropProps {
  size?: number;
  className?: string;
  speed?: 'fast' | 'medium';
  accentColor?: string;
}

/**
 * Multi-layered, counter-rotating gold mandala & orbital spinner
 * designed to sit behind text at subtle opacity so foreground details stay crisp.
 */
export function RoyalSpinnerBackdrop({
  size = 260,
  className = '',
  speed = 'fast',
  accentColor = '#C9A24B',
}: RoyalSpinnerBackdropProps) {
  const reduced = useReducedMotion();
  const outerDuration = speed === 'fast' ? '14s' : '24s';
  const innerDuration = speed === 'fast' ? '8s' : '16s';

  return (
    <div
      className={`relative shrink-0 pointer-events-none select-none flex items-center justify-center ${className}`}
      style={{ width: size, height: size, color: accentColor }}
      aria-hidden="true"
    >
      {/* Outer fast-spinning orbital ring */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="absolute inset-0 h-full w-full"
        style={
          reduced
            ? undefined
            : { animation: `spin ${outerDuration} linear infinite` }
        }
      >
        <circle
          cx="100"
          cy="100"
          r="94"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="6 6"
          opacity="0.7"
        />
        <circle
          cx="100"
          cy="100"
          r="82"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="2 8"
          opacity="0.6"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 100 + Math.cos(rad) * 94;
          const y = 100 + Math.sin(rad) * 94;
          return (
            <circle
              key={deg}
              cx={x}
              cy={y}
              r={deg % 90 === 0 ? '3' : '1.8'}
              fill="currentColor"
              opacity="0.85"
            />
          );
        })}
      </svg>

      {/* Inner faster counter-rotating chakra / starburst */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="absolute inset-0 h-full w-full"
        style={
          reduced
            ? undefined
            : {
                animation: `spin ${innerDuration} linear infinite reverse`,
              }
        }
      >
        <circle
          cx="100"
          cy="100"
          r="62"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="10 4"
          opacity="0.65"
        />
        {Array.from({ length: 12 }).map((_, i) => {
          const rad = (i * 30 * Math.PI) / 180;
          const x1 = 100 + Math.cos(rad) * 34;
          const y1 = 100 + Math.sin(rad) * 34;
          const x2 = 100 + Math.cos(rad) * 62;
          const y2 = 100 + Math.sin(rad) * 62;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="0.8"
              opacity="0.55"
            />
          );
        })}
        <path
          d="M100 42 L110 72 L140 82 L110 92 L100 122 L90 92 L60 82 L90 72 Z"
          transform="translate(0 18) scale(1 0.85)"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="currentColor"
          fillOpacity="0.06"
        />
      </svg>
    </div>
  );
}
