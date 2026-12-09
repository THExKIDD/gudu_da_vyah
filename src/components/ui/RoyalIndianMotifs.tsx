import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Animated Marigold & Mango-leaf Toran garland draped across the top of gates or arches.
 */
export function MarigoldToran({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`pointer-events-none select-none w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 72"
        fill="none"
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        {/* Main draped golden garlands */}
        <path
          d="M0 6 Q100 54 200 10 Q300 54 400 6"
          stroke="#C9A24B"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          opacity="0.75"
        />
        <path
          d="M0 12 Q100 64 200 18 Q300 64 400 12"
          stroke="#E8CF8F"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Marigold blossoms & bells along the drape */}
        {[
          { x: 45, y: 27, r: 6 },
          { x: 100, y: 39, r: 7.5 },
          { x: 155, y: 27, r: 6 },
          { x: 200, y: 16, r: 8 },
          { x: 245, y: 27, r: 6 },
          { x: 300, y: 39, r: 7.5 },
          { x: 355, y: 27, r: 6 },
        ].map((item, idx) => (
          <motion.g
            key={idx}
            animate={
              reduced
                ? undefined
                : { y: [0, idx % 2 === 0 ? 2 : -2, 0] }
            }
            transition={{
              duration: 2.8 + idx * 0.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Mango leaf */}
            <path
              d={`M${item.x} ${item.y - 8} Q${item.x - 5} ${item.y} ${item.x} ${item.y + 8} Q${item.x + 5} ${item.y} ${item.x} ${item.y - 8} Z`}
              fill="#0F4C3A"
              stroke="#C9A24B"
              strokeWidth="0.7"
              opacity="0.9"
            />
            {/* Marigold flower */}
            <circle
              cx={item.x}
              cy={item.y + 6}
              r={item.r}
              fill="#E6A817"
              stroke="#F3DF9E"
              strokeWidth="1"
            />
            <circle cx={item.x} cy={item.y + 6} r={item.r * 0.45} fill="#5C0A1E" />
            {/* Tiny hanging bell */}
            <line
              x1={item.x}
              y1={item.y + 6 + item.r}
              x2={item.x}
              y2={item.y + 14 + item.r}
              stroke="#E8CF8F"
              strokeWidth="0.9"
            />
            <circle
              cx={item.x}
              cy={item.y + 15 + item.r}
              r="2.2"
              fill="#E8CF8F"
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Flickering brass Diya (oil lamp) for ceremonial warmth.
 */
export function GlowingDiya({
  size = 44,
  className = '',
  delay = 0,
}: {
  size?: number;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Flame */}
      <motion.path
        d="M24 7 C27 13 30 17 28.5 22 C27.5 25 20.5 25 19.5 22 C18 17 21 13 24 7 Z"
        fill="#F7C948"
        animate={
          reduced
            ? undefined
            : {
                scaleY: [1, 1.12, 0.94, 1.08, 1],
                scaleX: [1, 0.93, 1.06, 0.96, 1],
                opacity: [0.9, 1, 0.85, 1, 0.9],
              }
        }
        transition={{
          duration: 1.6,
          delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '24px 23px' }}
      />
      <circle cx="24" cy="19" r="2.2" fill="#FFF7D6" />
      {/* Brass bowl */}
      <path
        d="M10 26 H38 C37 33 31 37 24 37 C17 37 11 33 10 26 Z"
        fill="#9B7729"
        stroke="#E8CF8F"
        strokeWidth="1.2"
      />
      <path
        d="M17 37 H31 L33 41 H15 L17 37 Z"
        fill="#C9A24B"
        stroke="#E8CF8F"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Scroll-animated Lotus & Paisley vine divider between sections.
 */
export function LotusVineDivider({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`pointer-events-none flex items-center justify-center py-2 px-6 ${className}`}
      aria-hidden="true"
    >
      <svg
        width="260"
        height="34"
        viewBox="0 0 260 34"
        fill="none"
        className="w-full max-w-[260px] text-[#C9A24B]"
      >
        <motion.path
          d="M10 17 Q55 6 95 17 T130 17"
          stroke="currentColor"
          strokeWidth="1"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.75 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <motion.path
          d="M250 17 Q205 6 165 17 T130 17"
          stroke="currentColor"
          strokeWidth="1"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.75 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        {/* Center Lotus Blossom */}
        <motion.g
          initial={reduced ? { scale: 1 } : { scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ transformOrigin: '130px 17px' }}
        >
          <path
            d="M130 5 C134 11 134 17 130 23 C126 17 126 11 130 5 Z"
            fill="rgba(232,207,143,0.35)"
            stroke="#E8CF8F"
            strokeWidth="1.1"
          />
          <path
            d="M122 10 C126 13 128 18 128 23 C123 21 120 15 122 10 Z"
            fill="rgba(201,162,75,0.22)"
            stroke="#C9A24B"
            strokeWidth="1"
          />
          <path
            d="M138 10 C134 13 132 18 132 23 C137 21 140 15 138 10 Z"
            fill="rgba(201,162,75,0.22)"
            stroke="#C9A24B"
            strokeWidth="1"
          />
          <circle cx="130" cy="25" r="2" fill="#E8CF8F" />
        </motion.g>
      </svg>
    </div>
  );
}
