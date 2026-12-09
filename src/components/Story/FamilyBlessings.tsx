import { WEDDING_DATA } from '../../data/wedding';
import { Reveal } from '../ui/Reveal';
import { SectionTitle } from '../ui/SectionTitle';
import { OrnamentDivider } from '../ui/OrnamentDivider';
import { GlowingDiya } from '../ui/RoyalIndianMotifs';
import { RoyalSpinnerBackdrop } from '../ui/RoyalSpinnerBackdrop';

export function FamilyBlessings() {
  const { brideParents, groomParents, brideFirstName, groomFirstName } =
    WEDDING_DATA.couple;

  return (
    <section id="blessings" className="relative overflow-hidden px-5 py-8 sm:py-10">
      <Reveal>
        <SectionTitle
          eyebrow="With Warmth & Blessings"
          title={WEDDING_DATA.story.heading}
          subtitle={WEDDING_DATA.story.note}
        />
      </Reveal>

      <Reveal delay={0.12}>
        <div className="relative mx-auto mt-7 max-w-md overflow-hidden rounded-2xl border border-[#C9A24B]/45 bg-[#5C0A1E]/45 p-6 sm:p-8 text-center shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-sm">
          {/* Fast counter-rotating mandala spinner behind the text */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-[0.14]">
            <RoyalSpinnerBackdrop size={280} speed="fast" />
          </div>

          <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#C9A24B]/20" />

          {/* Corner Diyas */}
          <GlowingDiya
            size={30}
            delay={0}
            className="absolute bottom-2 left-2.5 opacity-80"
          />
          <GlowingDiya
            size={30}
            delay={0.5}
            className="absolute bottom-2 right-2.5 opacity-80"
          />

          <div className="relative z-10">
            {/* Bride's Family */}
            <p className="font-display text-[11px] tracking-[0.22em] uppercase text-[#E8CF8F]/85">
              Daughter of
            </p>
            <p className="mt-1.5 font-display text-base sm:text-lg font-medium text-[#FBF5E6] leading-snug">
              {brideParents.father}
              <span className="block text-xs text-[#E8CF8F]/75 my-0.5">&amp;</span>
              {brideParents.mother}
            </p>
            <p className="mt-1.5 font-script text-3xl text-[#E8CF8F]">
              {brideFirstName}
            </p>

            <OrnamentDivider className="my-3.5" />

            {/* Groom's Family */}
            <p className="font-display text-[11px] tracking-[0.22em] uppercase text-[#E8CF8F]/85">
              Son of
            </p>
            <p className="mt-1.5 font-display text-base sm:text-lg font-medium text-[#FBF5E6]/90 leading-snug">
              {groomParents.father}
              <span className="block text-xs text-[#E8CF8F]/75 my-0.5">&amp;</span>
              {groomParents.mother}
            </p>
            <p className="mt-1.5 font-script text-3xl text-[#E8CF8F]">
              {groomFirstName}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
