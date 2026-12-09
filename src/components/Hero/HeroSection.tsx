import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { WEDDING_DATA } from '../../data/wedding';
import { GoldText } from '../ui/GoldText';
import { OrnamentDivider } from '../ui/OrnamentDivider';
import { RoyalMandala } from '../ui/RoyalMandala';
import { HangingJhumar } from '../ui/HangingJhumar';
import { AmbientDiyaGlow } from '../ui/AmbientDiyaGlow';
import { MarigoldToran } from '../ui/RoyalIndianMotifs';
import { royalFadeUp, royalStaggerContainer } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mandalaRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current || !mandalaRef.current) return;
      gsap.to(mandalaRef.current, {
        y: 80,
        rotation: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[88dvh] flex-col items-center justify-center overflow-hidden px-5 pt-14 pb-6 text-center"
    >
      {/* Top Marigold Toran & Swaying Hanging Jhumars */}
      <MarigoldToran className="absolute top-0 left-0 right-0 z-10 opacity-75" />
      <HangingJhumar
        size={48}
        delay={0}
        className="absolute top-2 left-3 sm:left-6 z-10 opacity-90"
      />
      <HangingJhumar
        size={48}
        delay={0.8}
        className="absolute top-2 right-3 sm:right-6 z-10 opacity-90"
      />

      {/* Scrubbed parallax royal mandala backdrop */}
      <div
        ref={mandalaRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15"
        aria-hidden="true"
      >
        <RoyalMandala
          size={360}
          className={`text-[#C9A24B] ${
            reduced ? '' : 'animate-[spin_90s_linear_infinite]'
          }`}
        />
      </div>

      {/* Inner arched gold border */}
      <div className="relative z-10 mt-6 w-full max-w-md rounded-t-[140px] sm:rounded-t-[180px] rounded-b-3xl border border-[#C9A24B]/45 bg-gradient-to-b from-[#5C0A1E]/75 via-[#3B0613]/85 to-[#25030B]/90 px-4 sm:px-6 py-9 sm:py-11 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm">
        <div className="pointer-events-none absolute inset-2 sm:inset-2.5 rounded-t-[132px] sm:rounded-t-[170px] rounded-b-2xl border border-[#C9A24B]/25" />

        {/* Ambient Diya Glow behind couple names */}
        <AmbientDiyaGlow className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-56" />

        <motion.div
          variants={royalStaggerContainer}
          initial={reduced ? 'visible' : 'hidden'}
          animate="visible"
          className="relative z-10 flex flex-col items-center"
        >
          {/* Auspicious Punjabi Shloka */}
          <motion.p
            variants={royalFadeUp}
            className="font-shloka text-sm sm:text-base text-[#E8CF8F] tracking-wide"
          >
            {WEDDING_DATA.shloka.text}
          </motion.p>
          <motion.p
            variants={royalFadeUp}
            className="mt-1 text-xs italic text-[#FBF5E6]/70"
          >
            {WEDDING_DATA.shloka.translation}
          </motion.p>

          <motion.div variants={royalFadeUp} className="my-3 w-full">
            <OrnamentDivider />
          </motion.div>

          <motion.p
            variants={royalFadeUp}
            className="font-display text-[11px] tracking-[0.26em] uppercase text-[#E8CF8F]/85"
          >
            {WEDDING_DATA.hero.invitationLine}
          </motion.p>

          <motion.p
            variants={royalFadeUp}
            className="mt-2 max-w-xs text-sm sm:text-base leading-relaxed text-[#FBF5E6]/85"
          >
            {WEDDING_DATA.hero.blessingLine}
          </motion.p>

          {/* Couple Names (First names only) */}
          <motion.div variants={royalFadeUp} className="my-5">
            <GoldText
              as="h1"
              className="font-script text-5xl sm:text-7xl leading-none py-1"
            >
              {WEDDING_DATA.couple.brideFirstName}
            </GoldText>
            <p className="font-display text-xs tracking-[0.3em] uppercase text-[#E8CF8F]/80 my-1">
              &amp;
            </p>
            <GoldText
              as="h1"
              className="font-script text-5xl sm:text-7xl leading-none py-1"
            >
              {WEDDING_DATA.couple.groomFirstName}
            </GoldText>
          </motion.div>

          {/* Date Pill */}
          <motion.div
            variants={royalFadeUp}
            className="inline-flex flex-col items-center rounded-full border border-[#C9A24B]/60 bg-[#25030B]/70 px-5 sm:px-7 py-2 sm:py-2.5"
          >
            <span className="font-display text-[10px] tracking-[0.26em] uppercase text-[#E8CF8F]/75">
              Save the Date
            </span>
            <span className="font-display text-xs sm:text-base font-semibold tracking-[0.14em] text-[#FBF5E6] mt-0.5">
              {WEDDING_DATA.mainDate.display}
            </span>
          </motion.div>

          <motion.p
            variants={royalFadeUp}
            className="mt-4 font-display text-xs tracking-[0.18em] text-[#C9A24B]"
          >
            {WEDDING_DATA.hashtag}
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#blessings"
        aria-label="Scroll to family blessings"
        className="relative z-10 mt-5 flex flex-col items-center gap-1 text-[#E8CF8F]/75 transition-opacity hover:opacity-100"
      >
        <span className="font-display text-[10px] tracking-[0.24em] uppercase">
          Scroll
        </span>
        <ChevronDown
          size={18}
          className={reduced ? '' : 'animate-bounce'}
        />
      </a>
    </section>
  );
}
