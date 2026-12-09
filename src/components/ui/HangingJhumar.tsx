import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface HangingJhumarProps {
  className?: string;
  delay?: number;
  size?: number;
}

/**
 * Ornate hanging Indian chandelier (jhumar) that gently sways
 * continuously even when the user pauses to read.
 */
export function HangingJhumar({
  className = '',
  delay = 0,
  size = 64,
}: HangingJhumarProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      gsap.fromTo(
        ref.current,
        { rotation: -3.2 },
        {
          rotation: 3.2,
          duration: 3.2,
          delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: 'top center',
        }
      );
    },
    { dependencies: [reduced, delay] }
  );

  return (
    <svg
      ref={ref}
      width={size}
      height={size * 1.65}
      viewBox="0 0 64 106"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Hanging Chain */}
      <line
        x1="32"
        y1="0"
        x2="32"
        y2="24"
        stroke="#C9A24B"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
      {/* Top Crown */}
      <path
        d="M20 34 C20 26, 44 26, 44 34 Z"
        stroke="#E8CF8F"
        strokeWidth="1.2"
        fill="rgba(201,162,75,0.22)"
      />
      {/* Main Dome */}
      <path
        d="M12 46 C12 34, 52 34, 52 46 L46 54 H18 L12 46 Z"
        stroke="#E8CF8F"
        strokeWidth="1.3"
        fill="rgba(92,10,30,0.75)"
      />
      {/* Inner Filigree */}
      <circle cx="32" cy="44" r="4" fill="#E8CF8F" opacity="0.85" />
      <circle cx="22" cy="45" r="2" fill="#C9A24B" />
      <circle cx="42" cy="45" r="2" fill="#C9A24B" />
      {/* Hanging Tassels */}
      {[18, 25, 32, 39, 46].map((x, idx) => {
        const len = idx === 2 ? 32 : idx === 1 || idx === 3 ? 24 : 18;
        return (
          <g key={x}>
            <line
              x1={x}
              y1="54"
              x2={x}
              y2={54 + len}
              stroke="#C9A24B"
              strokeWidth="1"
              opacity="0.8"
            />
            <circle cx={x} cy={54 + len + 2} r="2.2" fill="#E8CF8F" />
          </g>
        );
      })}
    </svg>
  );
}
