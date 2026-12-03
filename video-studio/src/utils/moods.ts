export type ParticlePreset =
  | 'dust_warm'
  | 'rain_streak'
  | 'hospital_calm'
  | 'embers'
  | 'snow_blizzard'
  | 'digital_pixels';

export interface MoodProfile {
  name: string;
  gradeFilter: string;
  tintGradient: string;
  tintBlendMode: 'soft-light' | 'overlay' | 'screen';
  tintOpacity: number;
  vignetteStrength: number;
  accentColor: string;
  secondaryAccent: string;
  particlePreset: ParticlePreset;
  particleDensity: number;
  pixelMatrixOpacity: number;
}

export const MOOD_PRESETS: Record<string, MoodProfile> = {
  tech_teal: {
    name: 'tech_teal',
    gradeFilter: 'contrast(1.10) saturate(1.04) brightness(0.97)',
    tintGradient:
      'radial-gradient(circle at 50% 40%, rgba(56, 189, 248, 0.22), rgba(10, 18, 36, 0.44))',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.68,
    vignetteStrength: 0.46,
    accentColor: '#38BDF8',
    secondaryAccent: '#E0F2FE',
    particlePreset: 'digital_pixels',
    particleDensity: 34,
    pixelMatrixOpacity: 0.16,
  },
  warm_home: {
    name: 'warm_home',
    gradeFilter: 'contrast(1.06) saturate(1.10) sepia(0.06)',
    tintGradient:
      'radial-gradient(circle at 50% 45%, rgba(255, 196, 118, 0.26), rgba(45, 22, 10, 0.34))',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.62,
    vignetteStrength: 0.40,
    accentColor: '#F5B041',
    secondaryAccent: '#FFE2B0',
    particlePreset: 'dust_warm',
    particleDensity: 26,
    pixelMatrixOpacity: 0.04,
  },
  whatsapp_emerald: {
    name: 'whatsapp_emerald',
    gradeFilter: 'contrast(1.10) saturate(1.06) brightness(0.96)',
    tintGradient:
      'radial-gradient(circle at 50% 45%, rgba(37, 211, 102, 0.24), rgba(8, 28, 24, 0.44))',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.70,
    vignetteStrength: 0.46,
    accentColor: '#25D366',
    secondaryAccent: '#D1FAE5',
    particlePreset: 'digital_pixels',
    particleDensity: 32,
    pixelMatrixOpacity: 0.18,
  },
  sunrise_triumph: {
    name: 'sunrise_triumph',
    gradeFilter: 'contrast(1.10) saturate(1.14) brightness(1.02)',
    tintGradient:
      'radial-gradient(circle at 50% 25%, rgba(255, 210, 110, 0.30), rgba(24, 40, 68, 0.24))',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.64,
    vignetteStrength: 0.36,
    accentColor: '#FFD166',
    secondaryAccent: '#FFFFFF',
    particlePreset: 'dust_warm',
    particleDensity: 28,
    pixelMatrixOpacity: 0.05,
  },
  youtube_amber: {
    name: 'youtube_amber',
    gradeFilter: 'contrast(1.12) saturate(1.06)',
    tintGradient:
      'linear-gradient(155deg, rgba(255, 107, 107, 0.20) 0%, rgba(18, 24, 42, 0.38) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.64,
    vignetteStrength: 0.44,
    accentColor: '#FF595E',
    secondaryAccent: '#FFE5E5',
    particlePreset: 'digital_pixels',
    particleDensity: 30,
    pixelMatrixOpacity: 0.14,
  },
  neon_pop: {
    name: 'neon_pop',
    gradeFilter: 'contrast(1.14) saturate(1.14)',
    tintGradient:
      'linear-gradient(135deg, rgba(255, 200, 55, 0.20) 0%, rgba(180, 40, 220, 0.22) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.58,
    vignetteStrength: 0.38,
    accentColor: '#FACC15',
    secondaryAccent: '#FEF08A',
    particlePreset: 'embers',
    particleDensity: 30,
    pixelMatrixOpacity: 0.12,
  },
  insta_dusk: {
    name: 'insta_dusk',
    gradeFilter: 'contrast(1.15) saturate(0.90) brightness(0.92)',
    tintGradient:
      'linear-gradient(180deg, rgba(168, 85, 247, 0.30) 0%, rgba(12, 12, 26, 0.58) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.76,
    vignetteStrength: 0.58,
    accentColor: '#E879F9',
    secondaryAccent: '#FAE8FF',
    particlePreset: 'digital_pixels',
    particleDensity: 36,
    pixelMatrixOpacity: 0.20,
  },
  festive_gold: {
    name: 'festive_gold',
    gradeFilter: 'contrast(1.16) saturate(1.12) brightness(0.95)',
    tintGradient:
      'radial-gradient(circle at 50% 55%, rgba(245, 158, 11, 0.28), rgba(20, 10, 18, 0.52))',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.70,
    vignetteStrength: 0.48,
    accentColor: '#FF9F43',
    secondaryAccent: '#FEF3C7',
    particlePreset: 'embers',
    particleDensity: 44,
    pixelMatrixOpacity: 0.08,
  },
  ai_cyber: {
    name: 'ai_cyber',
    gradeFilter: 'contrast(1.18) saturate(1.06) brightness(0.94)',
    tintGradient:
      'linear-gradient(180deg, rgba(34, 211, 238, 0.24) 0%, rgba(8, 18, 42, 0.54) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.74,
    vignetteStrength: 0.52,
    accentColor: '#22D3EE',
    secondaryAccent: '#CFFAFE',
    particlePreset: 'digital_pixels',
    particleDensity: 48,
    pixelMatrixOpacity: 0.24,
  },
  ai_sunrise: {
    name: 'ai_sunrise',
    gradeFilter: 'contrast(1.12) saturate(1.15) brightness(1.02)',
    tintGradient:
      'radial-gradient(circle at 50% 30%, rgba(255, 205, 86, 0.30), rgba(14, 38, 72, 0.30))',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.65,
    vignetteStrength: 0.38,
    accentColor: '#FBBF24',
    secondaryAccent: '#FFFFFF',
    particlePreset: 'digital_pixels',
    particleDensity: 38,
    pixelMatrixOpacity: 0.14,
  },
};

export function resolveMoodProfile(rawMood: string | undefined, sceneId?: string): MoodProfile {
  const key = `${rawMood ?? ''} ${sceneId ?? ''}`.toLowerCase();
  if (key in MOOD_PRESETS && rawMood && MOOD_PRESETS[rawMood]) {
    return MOOD_PRESETS[rawMood];
  }
  if (key.includes('ai_sunrise') || key.includes('finale') || key.includes('future')) {
    return MOOD_PRESETS.ai_sunrise;
  }
  if (key.includes('ai_cyber') || key.includes('awakening') || key.includes('ai')) {
    return MOOD_PRESETS.ai_cyber;
  }
  if (key.includes('festive') || key.includes('tamil') || key.includes('song4')) {
    return MOOD_PRESETS.festive_gold;
  }
  if (key.includes('insta')) {
    return MOOD_PRESETS.insta_dusk;
  }
  if (key.includes('neon') || key.includes('snapchat') || key.includes('song3')) {
    return MOOD_PRESETS.neon_pop;
  }
  if (key.includes('youtube')) {
    return MOOD_PRESETS.youtube_amber;
  }
  if (key.includes('whatsapp')) {
    return MOOD_PRESETS.whatsapp_emerald;
  }
  if (key.includes('sunrise') || key.includes('zindagi') || key.includes('song2')) {
    return MOOD_PRESETS.sunrise_triumph;
  }
  if (key.includes('warm') || key.includes('song1')) {
    return MOOD_PRESETS.warm_home;
  }
  return MOOD_PRESETS.tech_teal;
}
