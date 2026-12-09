import { useEffect, useRef, useState } from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { gsap } from '../../animations/gsapConfig';
import { WEDDING_DATA } from '../../data/wedding';
import { Reveal } from '../ui/Reveal';
import { SectionTitle } from '../ui/SectionTitle';
import { RoyalSpinnerBackdrop } from '../ui/RoyalSpinnerBackdrop';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ScratchVenueCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const burstRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const isDrawingRef = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isRevealed || reduced || !burstRef.current) return;
    const sparks = burstRef.current.querySelectorAll('.reveal-spark');
    gsap.fromTo(
      sparks,
      { scale: 0, opacity: 1, x: 0, y: 0 },
      {
        scale: 1,
        opacity: 0,
        x: (i) => Math.cos((i / sparks.length) * Math.PI * 2) * 110,
        y: (i) => Math.sin((i / sparks.length) * Math.PI * 2) * 70,
        duration: 0.95,
        ease: 'power3.out',
        stagger: 0.02,
      }
    );
  }, [isRevealed, reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || isRevealed) return;

    const drawFoil = () => {
      const width = container.offsetWidth || 320;
      const height = 190;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      // Draw rich metallic gold foil overlay
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#9B7729');
      grad.addColorStop(0.28, '#E8CF8F');
      grad.addColorStop(0.55, '#C9A24B');
      grad.addColorStop(0.82, '#F3DF9E');
      grad.addColorStop(1, '#9B7729');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle shimmer pattern
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1;
      for (let x = -height; x < width + height; x += 18) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height, height);
        ctx.stroke();
      }

      // Prompt text on foil
      ctx.fillStyle = '#3B0613';
      ctx.font = '600 14px Cinzel, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        WEDDING_DATA.scratchVenue.scratchLabel.toUpperCase(),
        width / 2,
        height / 2 - 8
      );

      ctx.font = 'italic 13px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Swipe finger or cursor here', width / 2, height / 2 + 16);
    };

    drawFoil();
    const ro = new ResizeObserver(() => drawFoil());
    ro.observe(container);
    return () => ro.disconnect();
  }, [isRevealed]);

  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const stride = 32;
    let totalSampled = 0;

    for (let i = 3; i < imageData.length; i += stride) {
      totalSampled += 1;
      if (imageData[i] < 128) {
        transparent += 1;
      }
    }

    if (totalSampled > 0 && transparent / totalSampled >= 0.42) {
      setIsRevealed(true);
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <section id="venue-reveal" className="relative overflow-hidden px-5 py-8 sm:py-10">
      {/* Fast orbital spinner behind the scratch section */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-[0.14]">
        <RoyalSpinnerBackdrop size={320} speed="fast" />
      </div>

      <Reveal>
        <SectionTitle
          eyebrow="Destination"
          title={WEDDING_DATA.scratchVenue.heading}
          subtitle={WEDDING_DATA.scratchVenue.subHeading}
        />
      </Reveal>

      <Reveal delay={0.12}>
        <div
          ref={containerRef}
          className="relative mx-auto mt-8 h-[190px] max-w-sm overflow-hidden rounded-2xl border-2 border-[#C9A24B]/70 bg-gradient-to-b from-[#5C0A1E] to-[#25030B] shadow-[0_14px_45px_rgba(0,0,0,0.45)] select-none"
        >
          {/* Celebration Burst Layer */}
          <div
            ref={burstRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
            aria-hidden="true"
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="reveal-spark absolute h-2 w-2 rounded-full bg-[#F3DF9E] opacity-0 shadow-[0_0_8px_#E8CF8F]"
              />
            ))}
          </div>

          {/* Underlying Revealed Content */}
          <div className="flex h-full flex-col items-center justify-center px-5 text-center">
            <div className="mb-1.5 flex items-center gap-1.5 text-[#E8CF8F]">
              <Sparkles size={16} />
              <span className="font-display text-[10px] tracking-[0.22em] uppercase">
                Venue Unveiled
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold text-[#FBF5E6]">
              {WEDDING_DATA.scratchVenue.venueName}
            </h3>
            <p className="mt-1 text-sm text-[#FBF5E6]/80">
              {WEDDING_DATA.scratchVenue.venueAddress}
            </p>
            <a
              href={WEDDING_DATA.scratchVenue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B]/70 bg-[#C9A24B]/20 px-4 py-1.5 font-display text-[11px] tracking-[0.14em] uppercase text-[#E8CF8F] transition-colors hover:bg-[#C9A24B]/35"
            >
              <MapPin size={13} />
              {WEDDING_DATA.scratchVenue.mapButtonLabel}
            </a>
          </div>

          {/* Interactive Gold Foil Canvas */}
          {!isRevealed && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 z-10 h-full w-full cursor-crosshair touch-none"
              onPointerDown={(e) => {
                isDrawingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!isDrawingRef.current) return;
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                isDrawingRef.current = false;
                checkRevealProgress();
              }}
              onPointerCancel={() => {
                isDrawingRef.current = false;
                checkRevealProgress();
              }}
            />
          )}
        </div>

        {/* Accessible fallback button for keyboard / reduced-motion users */}
        {!isRevealed && (
          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => setIsRevealed(true)}
              className={`text-xs underline underline-offset-4 text-[#E8CF8F]/70 hover:text-[#E8CF8F] cursor-pointer ${
                reduced ? 'font-semibold' : ''
              }`}
            >
              Tap here to reveal directly
            </button>
          </div>
        )}
      </Reveal>
    </section>
  );
}
