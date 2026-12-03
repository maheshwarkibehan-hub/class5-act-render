import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { MoodProfile } from '../utils/moods';

interface GeometricPatternProps {
  variant: string;
  durationFrames: number;
  mood: MoodProfile;
}

export const GeometricPattern: React.FC<GeometricPatternProps> = ({
  variant,
  durationFrames,
  mood,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationFrames)));

  const accent = mood.accentColor || '#38BDF8';
  const secondary = mood.secondaryAccent || '#E0F2FE';

  const rings = useMemo(() => [120, 210, 310, 420, 540, 680], []);
  const latticeCols = useMemo(() => Array.from({ length: 14 }, (_, i) => i), []);
  const latticeRows = useMemo(() => Array.from({ length: 9 }, (_, i) => i), []);
  const wavePaths = useMemo(() => [0, 1, 2, 3, 4, 5], []);

  const breath = 1 + Math.sin(t * 0.7) * 0.035;
  const globalDriftX = Math.sin(t * 0.25) * 28;
  const globalDriftY = Math.cos(t * 0.21) * 18;

  if (variant === 'geo_pixel_matrix') {
    const shift = (t * 60) % 120;
    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #0e1d36 0%, #070d1c 58%, #03060d 100%)',
          overflow: 'hidden',
        }}
      >
        <AbsoluteFill
          style={{
            transform: `perspective(1200px) rotateX(18deg) translate3d(${globalDriftX}px, ${globalDriftY}px, 0) scale(${1.12 * breath})`,
          }}
        >
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {latticeRows.map((r) =>
              latticeCols.map((c) => {
                const cx = c * 150 - 90 + shift;
                const cy = r * 140 - 60;
                const pulse = Math.sin(t * 1.8 - c * 0.5 + r * 0.4);
                const size = 28 + pulse * 12;
                const op = 0.16 + (pulse + 1) * 0.28;
                return (
                  <g key={`${r}-${c}`} transform={`translate(${cx}, ${cy})`} opacity={op}>
                    <rect
                      x={-size / 2}
                      y={-size / 2}
                      width={size}
                      height={size}
                      rx={4}
                      fill={c % 3 === 0 ? `${accent}28` : 'none'}
                      stroke={c % 2 === 0 ? accent : secondary}
                      strokeWidth={1.6}
                    />
                  </g>
                );
              }),
            )}
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (variant === 'geo_prism') {
    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #241935 0%, #111528 52%, #060810 100%)',
          overflow: 'hidden',
        }}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="prism-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
              <stop offset="55%" stopColor="#4c6ef5" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#060810" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={960} cy={540} r={540 * breath} fill="url(#prism-core)" />
          {wavePaths.map((idx) => {
            const pts: string[] = [];
            for (let x = 0; x <= 1920; x += 60) {
              const y =
                540 +
                Math.sin(x * 0.0045 + t * (0.9 + idx * 0.14) + idx * 0.9) * (95 + idx * 24) +
                Math.cos(x * 0.002 - t * 0.6) * 35;
              pts.push(`${x},${y.toFixed(1)}`);
            }
            return (
              <polyline
                key={idx}
                points={pts.join(' ')}
                fill="none"
                stroke={idx % 2 === 0 ? accent : secondary}
                strokeWidth={idx % 2 === 0 ? 2.2 : 1.3}
                opacity={0.28 + (idx / 6) * 0.35}
              />
            );
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  const scaleGrow = interpolate(progress, [0, 1], [0.96, 1.08]);
  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #1f1b2e 0%, #0e1729 52%, #05070d 100%)',
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          transform: `translate3d(${globalDriftX * 0.4}px, ${globalDriftY * 0.4}px, 0) scale(${scaleGrow * breath})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="mandala-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.42" />
              <stop offset="50%" stopColor={accent} stopOpacity="0.12" />
              <stop offset="100%" stopColor="#05070d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={960} cy={540} r={520} fill="url(#mandala-glow)" />
          {rings.map((r, idx) => (
            <circle
              key={r}
              cx={960}
              cy={540}
              r={r}
              fill="none"
              stroke={idx % 2 === 0 ? accent : secondary}
              strokeWidth={idx % 2 === 0 ? 1.8 : 1.1}
              strokeDasharray={idx % 2 === 0 ? '14 10' : '4 12'}
              opacity={0.45 - idx * 0.05}
              transform={`rotate(${(t * (idx % 2 === 0 ? 9 : -7)).toFixed(2)} 960 540)`}
            />
          ))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
