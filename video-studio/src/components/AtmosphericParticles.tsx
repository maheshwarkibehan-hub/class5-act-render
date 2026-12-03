import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ParticlePreset } from '../utils/moods';

interface ParticleSeed {
  id: number;
  x0: number;
  y0: number;
  size: number;
  speedX: number;
  speedY: number;
  phase: number;
  opacity: number;
  soft: boolean;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface AtmosphericParticlesProps {
  preset: ParticlePreset;
  density: number;
  accentColor: string;
}

export const AtmosphericParticles: React.FC<AtmosphericParticlesProps> = ({
  preset,
  density,
  accentColor,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo<ParticleSeed[]>(() => {
    return Array.from({ length: density }, (_, idx) => {
      const r1 = seededRandom(idx + 1);
      const r2 = seededRandom(idx + 101);
      const r3 = seededRandom(idx + 211);
      const r4 = seededRandom(idx + 311);
      const r5 = seededRandom(idx + 419);

      return {
        id: idx,
        x0: r1 * 1920,
        y0: r2 * 1080,
        size:
          preset === 'digital_pixels'
            ? 3 + r3 * 6
            : preset === 'embers'
              ? 2 + r3 * 4.5
              : 1.8 + r3 * 4,
        speedX:
          preset === 'digital_pixels'
            ? (r4 - 0.5) * 0.8
            : (r4 - 0.5) * 0.9,
        speedY:
          preset === 'embers' || preset === 'digital_pixels'
            ? -(0.7 + r5 * 1.9)
            : 0.4 + r5 * 1.0,
        phase: r4 * Math.PI * 2,
        opacity: 0.14 + r5 * 0.34,
        soft: r3 > 0.5,
      };
    });
  }, [density, preset]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map((p) => {
        const wobbleX = Math.sin(frame * 0.03 + p.phase) * 14;
        const x = ((p.x0 + frame * p.speedX + wobbleX) % 1920 + 1920) % 1920;
        const y = ((p.y0 + frame * p.speedY) % 1080 + 1080) % 1080;
        const flicker = 0.55 + 0.45 * Math.sin(frame * 0.08 + p.phase);

        if (preset === 'digital_pixels') {
          // Crisp luminous square pixel motes for screen/AI atmosphere
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: p.size,
                height: p.size,
                borderRadius: 1,
                backgroundColor: p.id % 3 === 0 ? '#FFFFFF' : accentColor,
                opacity: p.opacity * flicker,
                boxShadow: p.soft ? `0 0 10px ${accentColor}AA` : 'none',
                transform: 'translate(-50%, -50%)',
              }}
            />
          );
        }

        const color =
          preset === 'embers'
            ? p.id % 2 === 0
              ? '#FF9F43'
              : '#FFD166'
            : accentColor;

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: color,
              opacity: p.opacity * flicker,
              boxShadow: p.soft ? `0 0 10px ${color}` : 'none',
              transform: 'translate(-50%, -50%)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
