import React, { useMemo } from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import type { Engine, IOptions, RecursivePartial } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

const particlesInit = async (engine: Engine): Promise<void> => {
  await loadSlim(engine);
};

const ParticleBackground: React.FC = () => {
  const particlesOptions = useMemo<RecursivePartial<IOptions>>(() => ({
    background: {
      color: {
        value: '#0f172a',
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: 'push',
        },
        onHover: {
          enable: true,
          mode: 'repulse',
        },
        resize: true,
      },
      modes: {
        push: {
          quantity: 4,
        },
        repulse: {
          distance: 100,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: '#38bdf8',
      },
      links: {
        color: '#38bdf8',
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1,
      },
      collisions: {
        enable: true,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'bounce',
        },
        random: false,
        speed: 1,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80,
      },
      opacity: {
        value: 0.5,
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: 3,
      },
    },
    detectRetina: true,
  }), []);

  return (
    <ParticlesProvider init={particlesInit}>
      <Particles id="tsparticles" options={particlesOptions} />
    </ParticlesProvider>
  );
};

export default ParticleBackground;
