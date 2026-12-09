import type { Engine } from '@tsparticles/engine';
import { Particles, ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const initParticles = async (engine: Engine) => {
  await loadSlim(engine);
};

export function SparkleCanvas() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <ParticlesProvider init={initParticles}>
      <Particles
        id="royal-gold-sparkles"
        className="pointer-events-none fixed inset-0 z-10"
        options={{
          fpsLimit: 60,
          detectRetina: true,
          particles: {
            number: {
              value: 22,
              density: { enable: true, width: 800, height: 800 },
            },
            color: { value: ['#E8CF8F', '#C9A24B', '#FBF5E6'] },
            opacity: {
              value: { min: 0.15, max: 0.55 },
              animation: { enable: true, speed: 0.6, sync: false },
            },
            size: {
              value: { min: 1, max: 2.6 },
            },
            move: {
              enable: true,
              speed: 0.45,
              direction: 'top',
              random: true,
              straight: false,
              outModes: { default: 'out' },
            },
          },
          interactivity: {
            events: {
              onHover: { enable: false },
              onClick: { enable: false },
            },
          },
        }}
      />
    </ParticlesProvider>
  );
}
