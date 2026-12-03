import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface PixelMatrixEffectProps {
  accentColor: string;
  intensity: number; // 0..0.3
}

/**
 * Subtle broadcast-grade digital pixel grid & animated LED shimmer cells.
 * Gives digital/social-media/AI acts a cohesive "Screen Ke Us Paar" aesthetic
 * without ever blurring or obscuring the underlying B-roll or typography.
 */
export const PixelMatrixEffect: React.FC<PixelMatrixEffectProps> = ({
  accentColor,
  intensity,
}) => {
  const frame = useCurrentFrame();

  const cells = useMemo(() => {
    const out: Array<{ col: number; row: number; phase: number; freq: number }> = [];
    for (let i = 0; i < 42; i++) {
      const s1 = Math.sin(i * 19.31 + 7.1) * 43758.5453;
      const s2 = Math.sin(i * 37.7 + 13.7) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      out.push({
        col: Math.floor(r1 * 24),
        row: Math.floor(r2 * 13),
        phase: r1 * Math.PI * 2,
        freq: 0.05 + r2 * 0.08,
      });
    }
    return out;
  }, []);

  if (intensity <= 0.01) {
    return null;
  }

  const scanY = ((frame * 6) % 1280) - 160;
  const cellW = 80;
  const cellH = 80;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      {/* Micro LED sub-pixel lattice */}
      <AbsoluteFill
        style={{
          opacity: intensity * 0.45,
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          mixBlendMode: 'overlay',
        }}
      />

      {/* Animated digital pixel cells */}
      {cells.map((c, idx) => {
        const pulse = Math.max(0, Math.sin(frame * c.freq + c.phase));
        const op = interpolate(pulse, [0.4, 1], [0, intensity * 0.75], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (op <= 0.005) return null;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: c.col * cellW,
              top: c.row * cellH,
              width: cellW - 4,
              height: cellH - 4,
              borderRadius: 3,
              backgroundColor: idx % 4 === 0 ? '#FFFFFF' : accentColor,
              opacity: op,
              mixBlendMode: 'screen',
              boxShadow: `0 0 18px ${accentColor}55`,
            }}
          />
        );
      })}

      {/* Soft luminous digital scan sweep */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: scanY,
          height: 110,
          opacity: intensity * 0.42,
          background: `linear-gradient(180deg, transparent 0%, ${accentColor}44 50%, transparent 100%)`,
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};
