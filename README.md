# Palak & Karan — Wedding Invitation (`#GuduDaVyah`)

A royal, mobile-first single-page wedding invitation website built with React, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Motion, and tsParticles.

## Running Locally

```bash
npm install
npm run dev
```

## Editing Wedding Details, Venues & Photos

All content lives in a single file: **`src/data/wedding.ts`**.

- **Parents' Names:** Update `couple.groomParents` when ready.
- **Venue Names, Addresses & Google Maps Links:** Update `scratchVenue` and each item in `events` (`shagun`, `haldi`, `sangeet`, `wedding`).
- **Caricature Photos:** Place image files in `public/images/` and set `imageUrl: '/images/your-photo.png'` inside `royalFrames` in `src/data/wedding.ts`.
- **Custom Shehnai MP3 (Optional):** Place an MP3 file at `public/audio/shehnai.mp3`. Until then, a built-in Web Audio API Raag Bhupali Shehnai synthesizer plays automatically when guests tap to open the invitation.

## Building & Deploying (Free Tier)

```bash
npm run build
```

Deploy the generated `dist/` folder to **Vercel**, **Netlify**, or **Cloudflare Pages** (all free tier, zero backend required).
