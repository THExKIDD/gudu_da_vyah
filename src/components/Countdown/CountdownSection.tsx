import { AnimatePresence, motion } from 'motion/react';
import { WEDDING_DATA } from '../../data/wedding';
import { useCountdown } from '../../hooks/useCountdown';
import { Reveal } from '../ui/Reveal';
import { SectionTitle } from '../ui/SectionTitle';
import { GlowingDiya } from '../ui/RoyalIndianMotifs';
import { RoyalSpinnerBackdrop } from '../ui/RoyalSpinnerBackdrop';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CountdownSection() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(
    WEDDING_DATA.mainDate.isoTarget
  );
  const reduced = useReducedMotion();

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Mins', value: minutes },
    { label: 'Secs', value: seconds },
  ];

  return (
    <section id="countdown" className="relative overflow-hidden px-5 py-8 sm:py-10">
      {/* Fast-spinning golden time-wheel behind the countdown */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-[0.15]">
        <RoyalSpinnerBackdrop size={310} speed="fast" />
      </div>

      <Reveal>
        <SectionTitle
          eyebrow="Counting Every Moment"
          title="Until Forever Begins"
          subtitle={WEDDING_DATA.mainDate.display}
        />
      </Reveal>

      <Reveal delay={0.12}>
        {isPast ? (
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#C9A24B]/60 bg-[#5C0A1E]/60 p-6 text-center">
            <p className="font-script text-4xl text-[#E8CF8F]">
              The Celebrations Are Here!
            </p>
          </div>
        ) : (
          <div className="mx-auto mt-7 max-w-md">
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {units.map((u) => {
                const formatted = String(u.value).padStart(2, '0');
                return (
                  <div
                    key={u.label}
                    className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#C9A24B]/55 bg-gradient-to-b from-[#5C0A1E]/80 to-[#25030B]/90 py-3.5 sm:py-4 px-1.5 sm:px-2 shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
                  >
                    <div className="relative h-8 sm:h-9 flex items-center justify-center overflow-hidden">
                      {reduced ? (
                        <span className="font-display text-xl sm:text-3xl font-semibold text-[#E8CF8F] tabular-nums">
                          {formatted}
                        </span>
                      ) : (
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={formatted}
                            initial={{ y: 6, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -6, opacity: 0 }}
                            transition={{ duration: 0.16, ease: 'easeOut' }}
                            className="font-display text-xl sm:text-3xl font-semibold text-[#E8CF8F] tabular-nums"
                          >
                            {formatted}
                          </motion.span>
                        </AnimatePresence>
                      )}
                    </div>
                    <span className="mt-1 font-display text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#FBF5E6]/75">
                      {u.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Row of 4 flickering Diyas grounding the countdown */}
            <div className="mt-5 flex items-center justify-center gap-6 opacity-85">
              {[0, 0.3, 0.6, 0.9].map((delay, idx) => (
                <GlowingDiya key={idx} size={28} delay={delay} />
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  );
}
