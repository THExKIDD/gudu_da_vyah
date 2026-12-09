import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../../data/wedding';
import { Reveal } from '../ui/Reveal';
import { SectionTitle } from '../ui/SectionTitle';
import { GlowingDiya } from '../ui/RoyalIndianMotifs';
import { RoyalSpinnerBackdrop } from '../ui/RoyalSpinnerBackdrop';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function RoyalFramesSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="gallery" className="relative px-5 py-8 sm:py-10">
      <Reveal>
        <SectionTitle
          eyebrow="Moments & Portraits"
          title="Royal Gallery"
          subtitle="Ornate frames reserved for our upcoming caricature portraits"
        />
      </Reveal>

      <div className="mx-auto mt-8 grid max-w-md grid-cols-1 gap-6">
        {WEDDING_DATA.royalFrames.map((frame, idx) => {
          const isSparkling = activeId === frame.id;
          return (
            <Reveal key={frame.id} delay={idx * 0.1}>
              <motion.div
                onClick={() =>
                  setActiveId((prev) => (prev === frame.id ? null : frame.id))
                }
                whileHover={reduced ? undefined : { y: -4, scale: 1.01 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative cursor-pointer overflow-hidden rounded-t-[130px] rounded-b-2xl border-2 border-[#C9A24B]/60 bg-gradient-to-b from-[#5C0A1E]/70 to-[#25030B]/95 p-5 text-center shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
              >
                {/* Continuous subtle shimmer sweep while reading */}
                {!reduced && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#E8CF8F]/10 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{
                      duration: 4.5,
                      delay: idx * 1.1,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      ease: 'easeInOut',
                    }}
                  />
                )}

                <div className="pointer-events-none absolute inset-2 rounded-t-[122px] rounded-b-xl border border-[#C9A24B]/30" />

                {frame.imageUrl ? (
                  <img
                    src={frame.imageUrl}
                    alt={frame.caption}
                    loading="lazy"
                    className="mx-auto h-64 w-full rounded-t-[110px] rounded-b-lg object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-t-[110px] rounded-b-lg border border-dashed border-[#C9A24B]/40 bg-[#3B0613]/65 px-4">
                    <div
                      className={`pointer-events-none absolute inset-0 z-0 flex items-center justify-center transition-transform duration-700 ${
                        isSparkling ? 'scale-125 opacity-40' : 'opacity-20'
                      }`}
                    >
                      <RoyalSpinnerBackdrop size={185} speed="fast" />
                    </div>

                    {/* Parted Royal Jharokha Curtains */}
                    <svg
                      viewBox="0 0 240 180"
                      fill="none"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 0 H75 C55 60 35 120 0 180 Z"
                        fill="#5C0A1E"
                        stroke="#C9A24B"
                        strokeWidth="1"
                      />
                      <path
                        d="M240 0 H165 C185 60 205 120 240 180 Z"
                        fill="#5C0A1E"
                        stroke="#C9A24B"
                        strokeWidth="1"
                      />
                    </svg>

                    <GlowingDiya
                      size={30}
                      delay={idx * 0.3}
                      className="absolute bottom-2 left-4 opacity-80"
                    />
                    <GlowingDiya
                      size={30}
                      delay={idx * 0.3 + 0.5}
                      className="absolute bottom-2 right-4 opacity-80"
                    />

                    <motion.div
                      animate={
                        reduced
                          ? undefined
                          : {
                              scale: isSparkling ? [1, 1.35, 1] : [1, 1.1, 1],
                              opacity: [0.75, 1, 0.75],
                            }
                      }
                      transition={{
                        duration: isSparkling ? 0.6 : 2.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <Sparkles
                        size={22}
                        className="relative z-10 text-[#E8CF8F]/90 mb-2"
                      />
                    </motion.div>
                    <p className="relative z-10 font-display text-xs tracking-[0.2em] uppercase text-[#E8CF8F]">
                      {frame.title}
                    </p>
                    <p className="relative z-10 mt-1 text-sm italic text-[#FBF5E6]/75 max-w-[180px]">
                      {frame.placeholderNote}
                    </p>
                  </div>
                )}

                <p className="mt-4 font-script text-3xl text-[#E8CF8F]">
                  {frame.caption}
                </p>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
