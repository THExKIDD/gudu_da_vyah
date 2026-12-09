import { motion, useScroll, useSpring } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#25030B]/60"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#9B7729] via-[#F3DF9E] to-[#C9A24B] shadow-[0_0_10px_rgba(232,207,143,0.75)]"
        style={{ scaleX }}
      />
    </div>
  );
}
