# Wedding Invitation Website: Agent Brief

> Read this whole file before doing anything. Follow the phases in order. **Do not write implementation code until Phase 3 is explicitly approved by me.**

---

## 1. Project goal

Build a single-page **wedding invitation website** for my sister's wedding.

- **Feel:** traditional, classy, royal, cinematic. Think Indian wedding invite: maroon, gold, ivory, ornate but never cluttered.
- **Core experience:** smooth, luxurious scrolling with scroll-triggered animations, animated components, and a memorable opening sequence.
- **Audience:** guests opening the link on their **phones first** (most will come from WhatsApp), desktop second.
- **Budget:** everything must be **free** (libraries, assets, hosting).

---

## 2. Tech stack (use exactly this unless you flag a problem)

| Purpose | Choice |
|---|---|
| Build tool / framework | **Vite + React** (TypeScript preferred) |
| Styling | **Tailwind CSS** (v4 with the `@tailwindcss/vite` plugin) |
| Scroll-driven animation, parallax, pinning, timelines | **GSAP + ScrollTrigger** (+ `@gsap/react` for the `useGSAP` hook) |
| Smooth scrolling | **Lenis** |
| Component entrance / hover / gesture animations | **Motion** (formerly Framer Motion, `motion` package, import from `motion/react`) |
| Animated illustrations (diya, florals, mandala, kalash) | **lottie-react** (lazy-loaded) |
| Particles (petals, golden sparkles) | **tsParticles** (`@tsparticles/react`, `@tsparticles/slim`), kept subtle |
| Icons | **lucide-react** |
| Fonts | Google Fonts (see section 5) |
| Hosting target | Vercel, Netlify, or Cloudflare Pages (free tier) |

If you think a different choice is better for any row, **tell me in the plan (Phase 2)**, don't silently swap it.

---

## 3. Project setup (Phase 3 only, after approval)

```bash
npm create vite@latest wedding-invite -- --template react-ts
cd wedding-invite
npm install
npm install gsap @gsap/react lenis motion lottie-react lucide-react
npm install @tsparticles/react @tsparticles/slim @tsparticles/engine
npm install tailwindcss @tailwindcss/vite
```

Then:
- Add the `@tailwindcss/vite` plugin in `vite.config.ts` and `@import "tailwindcss";` in the main CSS file.
- Register GSAP plugins once: `gsap.registerPlugin(ScrollTrigger)`.
- Connect Lenis to ScrollTrigger (one RAF loop, `lenis.on('scroll', ScrollTrigger.update)`, drive Lenis from `gsap.ticker`, and set `gsap.ticker.lagSmoothing(0)`).
- Use `useGSAP()` for all GSAP animations so they clean up properly in React.

### Suggested structure

```
src/
  components/
    Intro/            # opening gate/curtain sequence
    Hero/
    Story/
    Events/           # timeline of ceremonies
    Venue/
    Gallery/
    Rsvp/
    Countdown/
    ui/               # shared: OrnamentDivider, GoldText, SectionTitle, Reveal
  animations/         # reusable GSAP / Motion helpers and variants
  hooks/              # useLenis, useReducedMotion, useCountdown
  data/
    wedding.ts        # ALL content (names, dates, venues, events), single source of truth
  assets/
    lottie/  svg/  images/  audio/
  styles/
    theme.css         # design tokens (colors, fonts)
```

**All wedding content lives in `src/data/wedding.ts`.** No hardcoded names, dates, or venues inside components, so I can edit content in one place.

---

## 4. Design system

**Palette (tokens in CSS variables / Tailwind theme):**
- Maroon `#5C0A1E` (primary), deep maroon `#3B0613`
- Gold `#C9A24B` (accent), light gold `#E8CF8F`
- Ivory `#FBF5E6` (background / text on dark)
- Optional accent: emerald `#0F4C3A` or royal blue `#14284B`

**Visual language:**
- Gold-foil gradient on key headings (`background-clip: text`)
- Paisley, mandala, and jali SVG borders and dividers
- Subtle paper or fabric texture on backgrounds
- Generous whitespace, symmetrical layouts, centered compositions
- Thin gold line frames around sections

---

## 5. Typography (Google Fonts)

- Headings: **Cinzel** or **Cormorant Garamond**
- Couple names / script accents: **Great Vibes** or **Pinyon Script**
- Body: **Cormorant Garamond** or **Lora**
- Punjabi / Hindi text if needed: **Noto Serif Gurmukhi** / **Tiro Devanagari Hindi**

Self-host or preload fonts with `font-display: swap` to avoid layout shift.

---

## 6. Planned sections (adjust after discussion with me)

1. **Intro**: gate / curtain / door opens on tap or scroll, with a "tap to open" prompt (also a user gesture to enable music)
2. **Hero**: couple names, date, a short blessing line, floating petals/sparkles
3. **Our Story / Family**: short, elegant text reveals
4. **Events timeline**: mehndi, sangeet, ceremony, reception (date, time, venue, dress code)
5. **Venue**: details + Google Maps embed / "Open in Maps" button
6. **Gallery**: photo reveal with parallax or masked transitions
7. **Countdown**: animated timer to the wedding date
8. **RSVP**: simple form, free backend (Google Sheets/Apps Script, Formspree, or Supabase free tier)
9. **Footer**: blessing, hashtag, thank-you

Plus: **background music** with a clear play/pause toggle (never autoplay with sound).

---

## 7. Animation guidelines

- Prefer a few **high-quality, intentional** animations over many random ones.
- Scroll: GSAP ScrollTrigger for pinned scenes, parallax layers, and scrubbed timelines. Motion `whileInView` for simple reveals.
- Easing should feel royal and unhurried: long durations (0.8 to 1.4s), `power3.out` / `expo.out`, gentle stagger.
- Animate only `transform` and `opacity` where possible. Avoid animating layout properties.
- **Respect `prefers-reduced-motion`**: provide a calm fallback (fades only, no parallax or pinning).
- **Mobile performance is the priority:** target a smooth 60fps on a mid-range Android phone. Reduce particle counts and disable heavy effects on small screens.
- Lazy-load Lottie files and heavy assets. Keep the initial load fast, with a tasteful loader if needed.
- Clean up ScrollTrigger instances and Lenis on unmount.

---

## 8. Quality requirements

- Mobile-first, responsive from 360px up to large desktop
- Accessible: semantic HTML, alt text, sufficient contrast (gold on maroon), keyboard-usable RSVP form, visible focus states
- No layout shift, no horizontal scroll bugs (watch `100vh` on mobile, use `dvh`)
- Open Graph / WhatsApp preview meta tags (title, description, preview image), since the link will be shared on WhatsApp
- Lighthouse performance target: 85+ on mobile
- Free assets only, and **note the license/source of every asset** in `ASSETS.md`

---

## 9. Workflow: follow these phases strictly

### Phase 0: Ingest inspiration
I will give you an **inspiration website link**. Visit it and study it thoroughly:
- Layout and section structure
- Scroll behavior (pinning, parallax, horizontal scroll, scrubbed sequences)
- Animation types, timing, and easing
- Typography, color usage, ornament style
- Interactions (hover, cursor effects, transitions, intro sequence)
- Anything that appears to be built with a specific library (check the page source/network if you can)

### Phase 1: Analysis report
Write a short report (in chat, or as `INSPIRATION_ANALYSIS.md`) covering:
- What makes the inspiration site feel premium
- A list of its key animations/effects and how each could be built with **our stack**
- What we should borrow, what we should adapt, and what we should skip (never copy code, assets, or text verbatim; recreate the *ideas* originally)

### Phase 2: Plan **with me** (mandatory checkpoint)
Before writing any implementation code:
1. Propose the final section list and the animation plan per section.
2. Propose the intro sequence concept.
3. List any deviations from this brief's stack or design, with reasons.
4. Ask me **all open questions in one batch**, including:
   - Couple's names, families, and date(s)
   - Events list (name, date, time, venue, dress code)
   - Language(s) to display (English / Hindi / Punjabi)
   - Photos available? Music track available?
   - RSVP: needed? Where should responses go?
   - Any must-have or must-avoid elements
5. Write the agreed plan to `PLAN.md` with a task checklist.
6. **Stop and wait for my explicit approval** ("approved" / "go ahead"). Do not proceed on assumptions.

### Phase 3: Implementation
Only after approval:
1. Run the project setup (section 3).
2. Build the design system and layout shell first (tokens, fonts, Lenis + GSAP wiring).
3. Implement section by section, in the order of `PLAN.md`. Use placeholder content from `src/data/wedding.ts` until I supply real details.
4. After each major section, **pause and show me a summary** (and run the dev server) so I can give feedback before you continue.
5. Tick off tasks in `PLAN.md` as you go.

### Phase 4: Polish and ship
- Performance pass on mobile, reduced-motion pass, accessibility pass
- Add meta/OG tags and favicon
- Write a short `README.md` (how to run, how to edit content, how to deploy)
- Help me deploy to a free host

---

## 10. Rules for you, the agent

- **Never skip the Phase 2 approval checkpoint.**
- Don't introduce paid services, API keys, or paid assets.
- Don't add libraries beyond this brief without asking.
- Keep code clean, typed, and componentized, with reusable animation helpers instead of copy-pasted GSAP blocks.
- If something in the inspiration site isn't feasible with our stack or free tools, say so and propose an alternative.
- Ask when unsure. A quick question beats a wrong build.

---

**Start now with Phase 0 as soon as I send the inspiration link. If I haven't sent it yet, confirm you've read this brief and wait.**
