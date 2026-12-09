# Wedding Invitation Website: Implementation Plan (`PLAN.md`)

> **Status:** Ready for Final Approval (Phase 2 Checkpoint)  
> **Rule:** Implementation begins immediately once you reply **"approved"** or **"go ahead"**.

---

## 1. Wedding Details & Single Source of Truth (`src/data/wedding.ts`)

- **Couple:** **Palak** & **Karan** *(first names only on the invite)*
- **Bride's Parents:** **Vipan Arora** & **Kiran Bala**
- **Groom's Parents:** `[Groom's Father]` & `[Groom's Mother]` *(placeholder)*
- **Wedding Date:** **23rd January 2027**
- **Hashtag:** `#GuduDaVyah`
- **Language:** English content with an auspicious Hindi/Punjabi shloka/blessing
- **Venues:** Placeholders for all venue names, addresses, and Google Maps links (easily editable in `src/data/wedding.ts`)
- **Couple Imagery:** Ornate royal animated frames as placeholders (ready for caricature illustrations later)
- **Background Music:** Wedding Shehnai instrumental with floating play/pause toggle (started on gate open, never autoplayed unmuted)

### Events Schedule
1. **Shagun** — *21st January 2027* (Time & Venue placeholder)
2. **Haldi** — *22nd January 2027, Day* (Time & Venue placeholder)
3. **Sangeet** — *22nd January 2027, Night* (Time & Venue placeholder)
4. **Wedding** — *23rd January 2027* (Time & Venue placeholder)

---

## 2. Architecture & Design System

### 2.1 Tech Stack (100% Free)
- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS variable design tokens (Maroon `#5C0A1E` / `#3B0613`, Gold `#C9A24B` / `#E8CF8F`, Ivory `#FBF5E6`)
- **Scroll Engine:** Lenis smooth scrolling synced with GSAP `ScrollTrigger` (`gsap.ticker.lagSmoothing(0)`)
- **Animations:** GSAP 3 + ScrollTrigger (`@gsap/react` via `useGSAP`) + Motion (`motion/react`)
- **Particles:** `@tsparticles/react` + `@tsparticles/slim` (subtle golden sparkles / petals)
- **Icons:** `lucide-react`
- **Typography:** Cinzel & Cormorant Garamond (Headings/Body), Great Vibes (Couple Names), Noto Serif Devanagari / Gurmukhi (Shloka)

### 2.2 Layout & Responsiveness
- **Mobile-First (WhatsApp Primary):** Designed for 360px–430px smartphone screens using `100dvh`, zero horizontal overflow, and touch-friendly interactions.
- **Desktop/Tablet:** Centered inside an ornate, royal gold-bordered invitation frame over a deep maroon textured backdrop (fixing the inspiration site's mobile-only `display: none` limitation).

---

## 3. Final Section Structure & Animation Plan

```mermaid
flowchart TD
    A["1. Royal Gate Intro (Door Unveil + Shehnai Trigger)"] --> B["2. Hero & Shloka (Palak & Karan, 23 Jan 2027, Particles)"]
    B --> C["3. Family Blessings (Parents & Invitation Note)"]
    C --> D["4. Interactive Scratch Card (Scratch to Reveal Venue)"]
    D --> E["5. Ceremonies Timeline (Shagun, Haldi, Sangeet, Wedding)"]
    E --> F["6. Royal Caricature Frames (Animated Photo Placeholders)"]
    F --> G["7. Countdown Timer (To 23rd Jan 2027)"]
    G --> H["8. Royal Footer (#GuduDaVyah, Blessings, Thank You)"]
```

| # | Section | Content & Interactions | Animation / Effects Plan |
|---|---|---|---|
| **1** | **Royal Gate Intro** | Ornate gold-embroidered royal double doors with glowing *"Tap to Open"* prompt. | GSAP timeline opens doors symmetrically (`power3.inOut`), revealing the Hero and unlocking Shehnai audio playback. |
| **2** | **Hero & Blessing** | Auspicious Hindi/Punjabi shloka, **Palak & Karan** in gold-foil script, **23rd Jan 2027**. | Motion staggered reveal for names + subtle floating golden dust (`tsParticles`). |
| **3** | **Family Blessings** | *"Vipan Arora & Kiran Bala"* and Groom's parents placeholders with formal wedding invite text. | Gentle upward fade with expanding ornamental gold divider. |
| **4** | **Scratch to Reveal** | Interactive gold-leaf scratch card revealing the main Wedding Venue placeholder & Map link. | HTML5 Canvas scratch-off (touch + mouse). At 50% scratched, auto-reveals with a GSAP sparkle burst. |
| **5** | **Ceremonies Showcase** | 4 themed stages:<br>• **Shagun** (21 Jan — Royal Maroon & Gold)<br>• **Haldi** (22 Jan Day — Turmeric Yellow & Marigold)<br>• **Sangeet** (22 Jan Night — Jewel Tones & Sparkle)<br>• **Wedding** (23 Jan — Grand Ivory, Maroon & Gold) | Scroll-triggered layer entrances (side florals, swaying jhumars), date/time badges, venue placeholders, and "Open in Maps" buttons. |
| **6** | **Royal Frames (Gallery)** | Ornate arch/mandala frames ready for future couple caricature illustrations. | Subtle parallax tilt + gentle floating shimmer on frames. |
| **7** | **Countdown Timer** | Live Days, Hours, Minutes, Seconds countdown to **23 Jan 2027**. | Gold-rimmed numeric cards with smooth tick transitions. |
| **8** | **Royal Footer** | `#GuduDaVyah`, closing blessing, family note, and floating Shehnai play/pause toggle. | Floating gold vinyl/lotus music button with subtle pulse when playing. |

*(Skipped per your instructions: Hotel/Accommodations section and RSVP section.)*

---

## 4. Phase 3 & 4 Task Checklist

- [x] **Task 1:** Vite + React + TypeScript setup & install dependencies (`gsap`, `@gsap/react`, `lenis`, `motion`, `lottie-react`, `lucide-react`, `@tsparticles/react`, `@tsparticles/slim`, `@tsparticles/engine`, `tailwindcss`, `@tailwindcss/vite`)
- [x] **Task 2:** Configure Tailwind CSS v4, royal theme tokens (`src/styles/theme.css`), and Google Fonts
- [x] **Task 3:** Wire up Lenis + GSAP ScrollTrigger (`src/hooks/useLenis.ts`) and `useReducedMotion`
- [x] **Task 4:** Create single source of truth `src/data/wedding.ts` with Palak & Karan's details, events, and placeholders
- [x] **Task 5:** Build shared UI ornaments (`OrnamentDivider`, `GoldText`, `Reveal`, `RoyalFrame`)
- [x] **Task 6:** Build Section 1 — Royal Gate Intro + Shehnai Music Controller (`src/components/Intro/`, `AudioToggle`)
- [x] **Task 7:** Build Section 2 & 3 — Hero, Shloka & Family Blessings (`src/components/Hero/`, `src/components/Story/`)
- [x] **Task 8:** Build Section 4 — HTML5 Canvas "Scratch to Reveal" Venue Card (`src/components/Venue/`)
- [x] **Task 9:** Build Section 5 — 4-Ceremony Themed Timeline: Shagun, Haldi, Sangeet, Wedding (`src/components/Events/`)
- [x] **Task 10:** Build Section 6 & 7 — Royal Caricature Frames (`src/components/Gallery/`) & Countdown (`src/components/Countdown/`)
- [x] **Task 11:** Build Section 8 — Royal Footer (`#GuduDaVyah`)
- [x] **Task 12:** Phase 4 Polish — Mobile 60fps check, `prefers-reduced-motion` pass, WhatsApp OG meta tags, `ASSETS.md`, and `README.md`
