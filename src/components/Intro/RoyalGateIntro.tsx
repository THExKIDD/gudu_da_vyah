import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { WEDDING_DATA } from '../../data/wedding';
import { GoldText } from '../ui/GoldText';
import { RoyalMandala } from '../ui/RoyalMandala';
import { GlowingDiya, MarigoldToran } from '../ui/RoyalIndianMotifs';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RoyalGateIntroProps {
  onEnter: () => void;
}

export function RoyalGateIntro({ onEnter }: RoyalGateIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const [isOpening, setIsOpening] = useState(false);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sealRef.current) return;
      gsap.to(sealRef.current, {
        scale: 1.03,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef, dependencies: [reduced] }
  );

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    if (reduced) {
      onEnter();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onEnter();
      },
    });

    tl.to(sealRef.current, {
      scale: 0.85,
      opacity: 0,
      duration: 0.45,
      ease: 'power2.in',
    })
      .to(
        leftDoorRef.current,
        {
          xPercent: -102,
          duration: 1.35,
          ease: 'power3.inOut',
        },
        '-=0.1'
      )
      .to(
        rightDoorRef.current,
        {
          xPercent: 102,
          duration: 1.35,
          ease: 'power3.inOut',
        },
        '<'
      )
      .to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
        },
        '-=0.25'
      );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#25030B] h-dvh w-screen"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Gate"
    >
      {/* Left Royal Door */}
      <div
        ref={leftDoorRef}
        className="relative h-full w-1/2 border-r border-[#C9A24B]/60 bg-gradient-to-br from-[#5C0A1E] via-[#3B0613] to-[#25030B] shadow-[inset_-12px_0_30px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        <div className="absolute inset-3 sm:inset-5 border border-[#C9A24B]/35 pointer-events-none" />
        <div className="absolute inset-5 sm:inset-8 border border-[#C9A24B]/15 pointer-events-none" />
        <MarigoldToran className="absolute top-0 left-0 w-[200%] opacity-90" />
        <div className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 h-20 sm:h-24 w-1.5 sm:w-2 rounded-full bg-gradient-to-b from-[#9B7729] via-[#E8CF8F] to-[#9B7729] opacity-80" />
        <div className="absolute bottom-7 right-6 sm:right-10 flex flex-col items-center">
          <div className="h-12 w-12 rounded-full bg-[#F7C948]/15 blur-xl" />
          <GlowingDiya size={42} delay={0} className="-mt-8" />
        </div>
      </div>

      {/* Right Royal Door */}
      <div
        ref={rightDoorRef}
        className="relative h-full w-1/2 border-l border-[#C9A24B]/60 bg-gradient-to-bl from-[#5C0A1E] via-[#3B0613] to-[#25030B] shadow-[inset_12px_0_30px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        <div className="absolute inset-3 sm:inset-5 border border-[#C9A24B]/35 pointer-events-none" />
        <div className="absolute inset-5 sm:inset-8 border border-[#C9A24B]/15 pointer-events-none" />
        <MarigoldToran className="absolute top-0 right-0 w-[200%] opacity-90" />
        <div className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 h-20 sm:h-24 w-1.5 sm:w-2 rounded-full bg-gradient-to-b from-[#9B7729] via-[#E8CF8F] to-[#9B7729] opacity-80" />
        <div className="absolute bottom-7 left-6 sm:left-10 flex flex-col items-center">
          <div className="h-12 w-12 rounded-full bg-[#F7C948]/15 blur-xl" />
          <GlowingDiya size={42} delay={0.45} className="-mt-8" />
        </div>
      </div>

      {/* Center Royal Seal Button */}
      <button
        ref={sealRef}
        type="button"
        onClick={handleOpen}
        className="group absolute z-10 flex items-center justify-center rounded-full p-2 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CF8F] cursor-pointer"
      >
        <div className="relative flex h-[min(78vw,290px)] w-[min(78vw,290px)] items-center justify-center overflow-hidden rounded-full border-2 border-[#C9A24B]/75 bg-[#3B0613]/95 shadow-[0_0_60px_rgba(201,162,75,0.28)] backdrop-blur-sm transition-shadow duration-500 group-hover:shadow-[0_0_80px_rgba(232,207,143,0.45)]">
          <RoyalMandala
            size={260}
            className="pointer-events-none absolute h-[88%] w-[88%] text-[#C9A24B]/30 transition-transform duration-1000 group-hover:rotate-12"
          />
          <div className="relative z-10 flex w-full max-w-[82%] flex-col items-center px-2">
            <p className="font-display text-[11px] sm:text-xs tracking-[0.14em] text-[#E8CF8F]/90 mb-1">
              {WEDDING_DATA.hashtag}
            </p>
            <GoldText className="font-script text-3xl sm:text-5xl leading-tight py-0.5 whitespace-nowrap">
              {WEDDING_DATA.couple.brideFirstName} &amp;{' '}
              {WEDDING_DATA.couple.groomFirstName}
            </GoldText>
            <span className="mt-2.5 inline-flex items-center justify-center rounded-full border border-[#C9A24B]/70 bg-[#5C0A1E]/85 px-3.5 py-1 font-display text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-[#E8CF8F] leading-snug">
              Tap to Open
            </span>
            <span className="mt-1.5 text-[11px] sm:text-xs italic text-[#FBF5E6]/70 leading-tight">
              {WEDDING_DATA.intro.subPrompt}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
