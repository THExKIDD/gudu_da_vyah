import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle ambient candlelight/diya aura that breathes gently while reading.
 */
export function AmbientDiyaGlow({ className = '' }: { className?: string }) {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !glowRef.current) return;
      gsap.to(glowRef.current, {
        scale: 1.12,
        opacity: 0.45,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { dependencies: [reduced] }
  );

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className={`pointer-events-none rounded-full bg-radial from-[#E8CF8F]/25 via-[#C9A24B]/10 to-transparent blur-2xl opacity-30 ${className}`}
    />
  );
}
