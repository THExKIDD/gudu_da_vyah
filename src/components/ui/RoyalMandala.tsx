export function RoyalMandala({
  className = '',
  size = 240,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="100"
        cy="100"
        r="94"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="3 3"
      />
      <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="100" cy="100" r="28" stroke="currentColor" strokeWidth="0.8" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.cos(angle) * 28;
        const y1 = 100 + Math.sin(angle) * 28;
        const x2 = 100 + Math.cos(angle) * 82;
        const y2 = 100 + Math.sin(angle) * 82;
        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="0.6"
              opacity="0.65"
            />
            <circle
              cx={100 + Math.cos(angle) * 69}
              cy={100 + Math.sin(angle) * 69}
              r="3"
              stroke="currentColor"
              strokeWidth="0.7"
            />
          </g>
        );
      })}
      <path
        d="M100 18 L112 42 L100 54 L88 42 Z M100 182 L112 158 L100 146 L88 158 Z M18 100 L42 88 L54 100 L42 112 Z M182 100 L158 88 L146 100 L158 112 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="rgba(201,162,75,0.08)"
      />
    </svg>
  );
}
