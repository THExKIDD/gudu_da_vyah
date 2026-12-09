# Assets & Licensing (`ASSETS.md`)

All assets used in this wedding invitation are 100% free and open-source or custom-generated in code.

| Asset / Resource | Source / License | Notes |
|---|---|---|
| **Google Fonts** (`Cinzel`, `Cormorant Garamond`, `Great Vibes`, `Noto Serif Devanagari`) | Google Fonts (SIL Open Font License 1.1) | Loaded via `index.html` with `display=swap`. |
| **Ornamental Mandalas, Dividers & Ceremony Icons** | Original custom inline SVGs | Hand-crafted vector graphics in `src/components/ui/` and `src/components/Events/`. |
| **Golden Sparkle Particles** | `@tsparticles/slim` (MIT License) | Lightweight particle configuration in `SparkleCanvas.tsx`. |
| **UI Icons** | `lucide-react` (ISC License) | Calendar, Clock, MapPin, Palette, Volume, Heart, Sparkles. |
| **Wedding Shehnai Audio** | Procedural Web Audio API Raag Bhupali Synth (Built-in) | Automatically plays when `/public/audio/shehnai.mp3` is not present. You can drop any royalty-free `.mp3` at `public/audio/shehnai.mp3` to override it. |
| **Couple Caricature Frames** | Placeholder Royal Frames | Ready for user-supplied caricature images in `src/data/wedding.ts` (`royalFrames[].imageUrl`). |
