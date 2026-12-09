# Inspiration Website Analysis: Sewken & Aseem Wedding Invite

**Target URL:** [sewkenwedsaseem.framer.website](https://sewkenwedsaseem.framer.website/)  
**Analyzed Build:** Framer static SSR bundle (`shared-lib.CGGwsez5.mjs`)  
**Audience Context:** Sister's wedding invitation website (*"Gudu da Vyah"*), mobile-first (WhatsApp link).

---

## 1. Executive Summary & Why It Feels Premium

The inspiration site succeeds because it abandons the generic corporate website format in favor of an **illustrated storybook journey**. Rather than scrolling down standard cards, the guest travels through each wedding ritual as an ornate, multi-layered visual diorama.

### What Makes It Feel Premium
1. **Thematic Palette Shifts per Ceremony:** Each function has its own distinct emotional mood and color story:
   - **Hero / Save the Date:** Deep midnight sky, glowing wire lights, hanging jhumars (chandeliers), floral frames.
   - **Haldi:** Bright turmeric yellow, floral marigolds, brass *katori* and *tokri*.
   - **Mehendi:** Lush emerald and jade botanicals, courtyard latticework (jali/grill), terracotta pots.
   - **Jaggo & Sangeet:** Glamorous jewel tones, hanging disco balls, celebratory dandiya sticks, light flares.
   - **Anand Karaj (The Sacred Vows):** Royal Gurdwara spiritual setting, serene ivory, champagne, gold, and pastel foliage.
   - **Reception:** Formal black-tie elegance, sparkling champagne glitter, modern luxury.
2. **Tactile Delight ("Scratch to Reveal"):** The venue announcement is hidden under an interactive gold foil scratch-off card that guests scratch with their finger/cursor to unveil the location.
3. **Typography Pairing:** A romantic calligraphic cursive script (**Great Vibes** / **Italianno**) for couple names and ceremonial titles, paired with a stately classical serif (**Cormorant Garamond**) for dates, times, and dress codes.
4. **Guest Utility:** Thoughtful practical touches like dress code color palettes with recommendations (e.g., modest pastels for Anand Karaj, black-tie for Reception) and accommodation distance calculations from venues.

### Why It "Works Only on Mobile Browsers"
During code disassembly of Framer's bundle, we discovered the author built the site strictly inside an internal frame named `phone component` and attached the class `hidden-72rtr7` for screens $\ge 1200\text{px}$. On desktop monitors, Framer literally applies `display: none`, rendering a blank white page!

> [!NOTE]
> **Our Advantage:** We will build mobile-first (optimized for 360px–430px WhatsApp browsers) but ensure desktop viewers see a royal, centered luxury mobile viewport framed with ornate Indian gold borders, or a fluid responsive experience with zero layout breakdown.

---

## 2. Key Animations & Effects: How We Recreate Them

| Inspiration Feature | How Inspiration Built It | How We Will Build It with Our Stack |
|---|---|---|
| **Opening Sequence** | Embedded 1.5MB MP4 video (`a0D26k1cnjQhzZ821fcTXeqvvQ.mp4`) that blocks until finished. | **Custom Royal Gate / Curtain Unveil** built with GSAP + Framer Motion (`motion/react`). An ornate gold-embroidered royal arch/door with a glowing *"Tap to Open"* prompt. The tap acts as the required browser user-gesture to start ambient Shehnai/Sitar music seamlessly. |
| **Interactive Scratch Card** | Custom Framer canvas component (`brushRadius: 20`, `revealPercentage: 50%`, `onReveal`). | **Lightweight HTML5 Canvas Scratch Component** with gold foil shimmer texture, multi-touch mobile support, canvas 2D scratch math, and a GSAP confetti/sparkle burst once 50% is scratched. |
| **Diorama Layer Entrances** | Framer spring animations on scroll (`stiffness: 174`, `damping: 60`, offset $X/Y \to 0$). | **GSAP ScrollTrigger + `@gsap/react`** (`useGSAP`) with gentle easing (`power3.out`, 1.0–1.2s duration) or `motion/react` `whileInView`. Elements float in symmetrically: leaves from edges, chandeliers from top, couples from center. |
| **Hanging Ornaments & Petals** | Static image layers with slight transforms. | **Subtle GSAP floating sway** on chandeliers/jhumars and delicate golden sparkles / rose petals using **tsParticles** (`@tsparticles/slim`) kept low-density for 60fps mobile performance. |
| **Smooth Scrolling** | Framer internal smooth scroll. | **Lenis** connected to GSAP ticker (`gsap.ticker.lagSmoothing(0)`), ensuring buttery 60fps scrolling on both iOS Safari and Android Chrome. |
| **Event Timeline & Dress Codes** | Multi-screen illustrated timeline with time/location chips. | **Modular Ceremony Cards** with gold-rimmed badges, dress code color swatches, calendar add buttons, and direct Google Maps link pins. |
| **RSVP System** | Framer Form endpoint (`api.framer.com/forms/...`). | **Clean, accessible React RSVP Form** with attendance toggle, guest counter, multi-select event checkboxes (Haldi, Mehendi, Sangeet, Anand Karaj, Reception), and free webhook integration (Google Sheets / Formspree / Supabase). |
| **Background Music** | Tied to video volume in inspiration. | **Dedicated Floating Music Toggle** (gold spinning vinyl / royal lotus icon) with Shehnai/flute/sitar instrumental, state persistence, and mute/unmute control. |

---

## 3. What to Borrow, Adapt, and Skip

### What to Borrow
1. **The Ceremony-by-Ceremony Illustrated Flow:** Individual themed sections for Haldi, Mehendi, Sangeet, Anand Karaj, and Reception with clear times, locations, and dress codes.
2. **The "Scratch to Reveal" Venue Surprise:** Guests love the tactile mini-game of scratching to reveal the wedding hall.
3. **Dress Code Guidance with Color Palettes:** Giving guests specific color suggestions (e.g., yellows for Haldi, pastels for Anand Karaj) elevates wedding guest coordination.
4. **Accommodation & Distance Guide:** Clear distance in kilometers to the venue with direct booking links.
5. **Event-Specific RSVP Checkboxes:** Allowing guests to specify exactly which events they are attending rather than just a generic yes/no.

### What to Adapt
1. **Desktop Experience:** Instead of hiding content on desktop (`hidden-72rtr7`), create an elegant dual-mode: on mobile it fills the screen perfectly; on desktop it renders in an opulent royal mock-chassis (like a luxury smartphone or gilded royal invitation scroll) with maroon patterned wallpaper in the background.
2. **Assets & Illustrations:** Do not steal copyrighted PNGs from the inspiration site. We will craft custom, crisp SVG mandalas, floral borders, jhumars, and royalty-free traditional Indian illustrations with consistent gold vector styling.
3. **Intro Sequence:** Replace the heavy video (which can buffer or get blocked on low data) with a code-driven vector curtain/door opening that loads instantly.
4. **Single Source of Truth:** Centralize all data (couple names, dates, ceremonies, addresses, map coordinates, colors) into `src/data/wedding.ts`.

### What to Skip
1. **Framer Dependency / Proprietary Forms:** Skip proprietary Framer form backends and bulky runtime JS (Framer runtime was over 400KB).
2. **Heavy Autoplay Video:** Avoid forcing users to download large MP4 files before seeing the site.
3. **Hardcoded Strings:** Avoid scattering wedding dates and names across individual components.

---

## 4. Next Step: Phase 2 Plan Checkpoint

We are ready to transition to **Phase 2 (Plan with Me)** to define the final section list, intro sequence, and question batch for your approval before writing any code.
