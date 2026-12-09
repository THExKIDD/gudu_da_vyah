import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../../data/wedding';
import { GoldText } from '../ui/GoldText';
import { OrnamentDivider } from '../ui/OrnamentDivider';
import { Reveal } from '../ui/Reveal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Petal {
  id: number;
  x: number;
  rotate: number;
  delay: number;
}

export function RoyalFooter() {
  const [blessingCount, setBlessingCount] = useState(0);
  const [petals, setPetals] = useState<Petal[]>([]);
  const reduced = useReducedMotion();

  const triggerBlessing = () => {
    setBlessingCount((c) => c + 1);
    if (reduced) return;

    const batchId = Date.now();
    const newPetals: Petal[] = Array.from({ length: 12 }).map((_, idx) => ({
      id: batchId + idx,
      x: (idx - 5.5) * 26 + (Math.random() * 16 - 8),
      rotate: Math.random() * 360,
      delay: idx * 0.03,
    }));

    setPetals(newPetals);
    window.setTimeout(() => {
      setPetals((prev) => prev.filter((p) => p.id < batchId));
    }, 1600);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#C9A24B]/30 bg-[#25030B]/90 px-5 pt-14 pb-24 text-center">
      <Reveal>
        <p className="font-shloka text-sm sm:text-base text-[#E8CF8F]/90">
          {WEDDING_DATA.footer.closingShloka}
        </p>

        <GoldText
          as="h2"
          className="mt-4 font-script text-4xl sm:text-6xl leading-tight py-1"
        >
          {WEDDING_DATA.couple.brideFirstName} &amp;{' '}
          {WEDDING_DATA.couple.groomFirstName}
        </GoldText>

        <p className="mt-2 font-display text-xs sm:text-sm tracking-[0.18em] text-[#C9A24B]">
          {WEDDING_DATA.hashtag}
        </p>

        {/* Interactive Blessing Shower Button */}
        <div className="relative mt-6 flex flex-col items-center">
          <div className="pointer-events-none absolute -top-2 flex items-center justify-center">
            <AnimatePresence>
              {petals.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ y: 0, x: 0, opacity: 1, scale: 0.7, rotate: 0 }}
                  animate={{
                    y: -115,
                    x: p.x,
                    opacity: 0,
                    scale: 1.15,
                    rotate: p.rotate,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1.35,
                    delay: p.delay,
                    ease: 'easeOut',
                  }}
                  className="absolute text-[#E8CF8F]"
                >
                  <Heart size={14} className="fill-[#C9A24B] text-[#E8CF8F]" />
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            onClick={triggerBlessing}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/70 bg-[#5C0A1E]/80 px-5 py-2 font-display text-[11px] tracking-[0.18em] uppercase text-[#E8CF8F] shadow-[0_6px_24px_rgba(201,162,75,0.2)] transition-colors hover:bg-[#5C0A1E] cursor-pointer"
          >
            <Sparkles size={14} />
            Shower Blessings
          </motion.button>

          {blessingCount > 0 && (
            <p className="mt-2 text-xs italic text-[#E8CF8F]/85">
              {blessingCount === 1
                ? 'Blessings sent to Palak & Karan!'
                : `${blessingCount} blessings showered upon Palak & Karan!`}
            </p>
          )}
        </div>

        <OrnamentDivider className="my-5" />

        <p className="mx-auto max-w-sm text-base italic text-[#FBF5E6]/80">
          {WEDDING_DATA.footer.thankYou}
        </p>

        <p className="mt-4 flex items-center justify-center gap-1.5 font-display text-xs tracking-[0.16em] uppercase text-[#E8CF8F]/85">
          <Heart size={13} className="fill-[#C9A24B] text-[#C9A24B]" />
          {WEDDING_DATA.footer.signOff}
        </p>
      </Reveal>
    </footer>
  );
}
