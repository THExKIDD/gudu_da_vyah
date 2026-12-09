import { useRef } from 'react';
import { Calendar, CalendarPlus, Clock, MapPin, Palette } from 'lucide-react';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { WEDDING_DATA, type WeddingEvent } from '../../data/wedding';
import { SectionTitle } from '../ui/SectionTitle';
import { Reveal } from '../ui/Reveal';
import { GlowingDiya, LotusVineDivider } from '../ui/RoyalIndianMotifs';
import { RoyalSpinnerBackdrop } from '../ui/RoyalSpinnerBackdrop';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function CeremonyIcon({ id }: { id: WeddingEvent['id'] }) {
  switch (id) {
    case 'shagun':
      return <GlowingDiya size={36} delay={0.2} />;
    case 'haldi':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="6"
            stroke="#F7D26A"
            strokeWidth="1.4"
            fill="rgba(247,210,106,0.22)"
          />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const x1 = 18 + Math.cos(angle) * 9;
            const y1 = 18 + Math.sin(angle) * 9;
            const x2 = 18 + Math.cos(angle) * 14;
            const y2 = 18 + Math.sin(angle) * 14;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#F7D26A"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      );
    case 'sangeet':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M14 25V11L27 8V22"
            stroke="#E8CF8F"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11.5" cy="25.5" r="3" stroke="#E8CF8F" strokeWidth="1.4" />
          <circle cx="24.5" cy="22.5" r="3" stroke="#E8CF8F" strokeWidth="1.4" />
        </svg>
      );
    case 'wedding':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M7 30V16C7 9.5 18 5 18 5C18 5 29 9.5 29 16V30"
            stroke="#F3DF9E"
            strokeWidth="1.4"
            fill="rgba(243,223,158,0.12)"
          />
          <circle cx="18" cy="18" r="4" stroke="#F3DF9E" strokeWidth="1.3" />
        </svg>
      );
  }
}

const EVENT_ICS_DATES: Record<WeddingEvent['id'], { start: string; end: string }> = {
  shagun: { start: '20270121T110000', end: '20270121T150000' },
  haldi: { start: '20270122T110000', end: '20270122T150000' },
  sangeet: { start: '20270122T193000', end: '20270122T233000' },
  wedding: { start: '20270123T110000', end: '20270123T170000' },
};

function downloadCalendarEvent(ev: WeddingEvent) {
  const { start, end } = EVENT_ICS_DATES[ev.id];
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GuduDaVyah//Wedding Invite//EN',
    'BEGIN:VEVENT',
    `UID:${ev.id}-palak-karan@gududavyah`,
    `DTSTART;TZID=Asia/Kolkata:${start}`,
    `DTEND;TZID=Asia/Kolkata:${end}`,
    `SUMMARY:Palak & Karan — ${ev.title} (${WEDDING_DATA.hashtag})`,
    `DESCRIPTION:${ev.description} Dress Code: ${ev.dressCode}`,
    `LOCATION:${ev.venueName} - ${ev.venueAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Palak-Karan-${ev.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export function CeremoniesSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const cards = gsap.utils.toArray<HTMLElement>('.ceremony-card');
      cards.forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 36,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef, dependencies: [reduced] }
  );

  return (
    <section
      id="ceremonies"
      ref={containerRef}
      className="relative px-5 py-8 sm:py-10"
    >
      <Reveal>
        <SectionTitle
          eyebrow="The Festivities"
          title="Sacred Ceremonies"
          subtitle="Three days of timeless traditions, music, and joyous celebration"
        />
      </Reveal>

      <div className="mx-auto mt-8 flex max-w-md flex-col">
        {WEDDING_DATA.events.map((ev, index) => (
          <div key={ev.id} className="flex flex-col items-center">
            <motion.article
              whileTap={reduced ? undefined : { scale: 0.985 }}
              className="ceremony-card relative w-full overflow-hidden rounded-3xl border p-5 sm:p-7 shadow-[0_16px_45px_rgba(0,0,0,0.45)]"
              style={{
                background: `linear-gradient(160deg, ${ev.theme.bgFrom} 0%, ${ev.theme.bgTo} 100%)`,
                borderColor: ev.theme.border,
              }}
            >
              {/* Fast-spinning thematic mandala subtly tucked behind card text */}
              <div className="pointer-events-none absolute -right-12 -bottom-12 z-0 opacity-[0.07]">
                <RoyalSpinnerBackdrop
                  size={230}
                  speed="fast"
                  accentColor={ev.theme.accent}
                />
              </div>

              {/* Subtle inner hairline frame */}
              <div
                className="pointer-events-none absolute inset-2.5 rounded-2xl border opacity-35"
                style={{ borderColor: ev.theme.accent }}
              />

              {/* Subtle floating corner glow */}
              {!reduced && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full blur-2xl"
                  style={{ backgroundColor: ev.theme.accent }}
                  animate={{ opacity: [0.06, 0.14, 0.06], scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}

              <div className="relative z-10">
                {/* Top Row: Event Number + Icon */}
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 font-display text-[10px] tracking-[0.2em] uppercase"
                    style={{
                      backgroundColor: ev.theme.badgeBg,
                      color: ev.theme.accent,
                    }}
                  >
                    0{index + 1} · {ev.timeOfDay}
                  </span>
                  <motion.div
                    animate={reduced ? undefined : { y: [0, -3, 0] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <CeremonyIcon id={ev.id} />
                  </motion.div>
                </div>

                {/* Title */}
                <h3
                  className="mt-4 font-script text-4xl sm:text-5xl leading-tight"
                  style={{ color: ev.theme.accent }}
                >
                  {ev.title}
                </h3>
                <p className="font-display text-xs tracking-[0.18em] uppercase text-[#FBF5E6]/75">
                  {ev.subtitle}
                </p>

                <p className="mt-3 text-base leading-relaxed text-[#FBF5E6]/85">
                  {ev.description}
                </p>

                {/* Details Grid */}
                <div className="mt-5 space-y-2.5 border-t border-[#FBF5E6]/15 pt-4 text-sm text-[#FBF5E6]/90">
                  <div className="flex items-start gap-2.5">
                    <Calendar
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: ev.theme.accent }}
                    />
                    <span className="font-medium">{ev.date}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: ev.theme.accent }}
                    />
                    <span className="break-words">{ev.time}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: ev.theme.accent }}
                    />
                    <div className="min-w-0">
                      <p className="font-medium break-words">{ev.venueName}</p>
                      <p className="text-xs text-[#FBF5E6]/70 break-words">
                        {ev.venueAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Palette
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: ev.theme.accent }}
                    />
                    <div className="flex flex-col gap-1.5">
                      <span>{ev.dressCode}</span>
                      <div className="flex items-center gap-1.5">
                        {ev.dressSwatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-3.5 w-3.5 rounded-full border border-white/40"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons: Map + Save to Calendar */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <a
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 px-3 font-display text-[10px] sm:text-[11px] tracking-[0.14em] uppercase transition-colors hover:bg-white/10"
                    style={{
                      borderColor: ev.theme.border,
                      color: ev.theme.accent,
                    }}
                  >
                    <MapPin size={13} />
                    Maps
                  </a>

                  <button
                    type="button"
                    onClick={() => downloadCalendarEvent(ev)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 px-3 font-display text-[10px] sm:text-[11px] tracking-[0.14em] uppercase transition-colors hover:bg-white/10 cursor-pointer"
                    style={{
                      borderColor: ev.theme.border,
                      color: ev.theme.accent,
                    }}
                  >
                    <CalendarPlus size={13} />
                    Save Date
                  </button>
                </div>
              </div>
            </motion.article>

            {/* Delicate lotus-vine divider between ceremony cards */}
            {index < WEDDING_DATA.events.length - 1 && (
              <LotusVineDivider className="my-2" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
