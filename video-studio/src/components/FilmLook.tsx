import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { MoodProfile } from '../utils/moods';
import { AtmosphericParticles } from './AtmosphericParticles';
import { PixelMatrixEffect } from './PixelMatrixEffect';

interface FilmLookProps {
  mood: MoodProfile;
  pixelOverride?: number;
  children: React.ReactNode;
}

const GRAIN_TILES = [
  'grain/grain_0.png',
  'grain/grain_1.png',
  'grain/grain_2.png',
  'grain/grain_3.png',
];

export const FilmLook: React.FC<FilmLookProps> = ({
  mood,
  pixelOverride,
  children,
}) => {
  const frame = useCurrentFrame();
  const grainIdx = Math.floor(frame / 2) % GRAIN_TILES.length;
  const shiftX = (frame * 17) % 256;
  const shiftY = (frame * 29) % 256;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050608', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          filter: mood.gradeFilter,
        }}
      >
        {children}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background: mood.tintGradient,
          mixBlendMode: mood.tintBlendMode,
          opacity: mood.tintOpacity,
          pointerEvents: 'none',
        }}
      />

      <PixelMatrixEffect
        accentColor={mood.accentColor}
        intensity={pixelOverride ?? mood.pixelMatrixOpacity}
      />

      <AtmosphericParticles
        preset={mood.particlePreset}
        density={mood.particleDensity}
        accentColor={mood.accentColor}
      />

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 54%, rgba(0,0,0,${mood.vignetteStrength}) 100%)`,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile(GRAIN_TILES[grainIdx])})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
          backgroundPosition: `${shiftX}px ${shiftY}px`,
          opacity: 0.08,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
