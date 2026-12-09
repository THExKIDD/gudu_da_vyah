import { useState } from 'react';
import { WEDDING_DATA } from './data/wedding';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import { useWeddingAudio } from './hooks/useWeddingAudio';
import { RoyalGateIntro } from './components/Intro/RoyalGateIntro';
import { HeroSection } from './components/Hero/HeroSection';
import { FamilyBlessings } from './components/Story/FamilyBlessings';
import { ScratchVenueCard } from './components/Venue/ScratchVenueCard';
import { CeremoniesSection } from './components/Events/CeremoniesSection';
import { RoyalFramesSection } from './components/Gallery/RoyalFramesSection';
import { CountdownSection } from './components/Countdown/CountdownSection';
import { RoyalFooter } from './components/Footer/RoyalFooter';
import { SparkleCanvas } from './components/ui/SparkleCanvas';
import { AudioToggle } from './components/ui/AudioToggle';
import { ScrollProgressRibbon } from './components/ui/ScrollProgressRibbon';
import { LotusVineDivider } from './components/ui/RoyalIndianMotifs';

export function App() {
  const [gateOpened, setGateOpened] = useState(false);
  const reducedMotion = useReducedMotion();

  useLenis(gateOpened, reducedMotion);
  const { isPlaying, play, toggle } = useWeddingAudio(WEDDING_DATA.audio.src);

  const handleEnter = () => {
    setGateOpened(true);
    void play();
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#25030B] royal-paper-texture text-[#FBF5E6]">
      {/* Golden Scroll Progress Bar */}
      {gateOpened && <ScrollProgressRibbon />}

      {/* Subtle Golden Sparkles */}
      {gateOpened && <SparkleCanvas />}

      {/* Royal Gate Opening Sequence */}
      {!gateOpened && <RoyalGateIntro onEnter={handleEnter} />}

      {/* Floating Shehnai Music Toggle */}
      {gateOpened && <AudioToggle isPlaying={isPlaying} onToggle={toggle} />}

      {/* Mobile-first Invitation Shell (centered royal frame on desktop) */}
      <main className="relative z-20 mx-auto min-h-dvh w-full max-w-[460px] bg-gradient-to-b from-[#3B0613] via-[#4A0818] to-[#25030B] sm:border-x sm:border-[#C9A24B]/35 sm:shadow-[0_0_80px_rgba(0,0,0,0.75)]">
        <HeroSection />
        <LotusVineDivider />
        <FamilyBlessings />
        <LotusVineDivider />
        <ScratchVenueCard />
        <LotusVineDivider />
        <CeremoniesSection />
        <LotusVineDivider />
        <RoyalFramesSection />
        <LotusVineDivider />
        <CountdownSection />
        <RoyalFooter />
      </main>
    </div>
  );
}

export default App;
