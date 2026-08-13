import type { ThemeConfig, ThemeId } from '../types';

export const THEMES: Record<ThemeId, ThemeConfig> = {
  sunset: {
    id: 'sunset',
    name: 'Sunset Goa',
    subtitle: 'Golden hour beach hack vibes',
    bgImage: '/assets/theme-sunset.png',
    colors: {
      primary: '#FF6B35', // Goa Sunset Orange
      secondary: '#F7C59F', // Sand
      accent: '#2EC4B6', // Ocean Teal
      dark: '#1A1A2E', // Twilight Navy
      light: '#FFF5F0', // Cream
      cardBgGradient: ['#1A1A2E', '#16213E'],
      textPrimary: '#FFFFFF',
      textSecondary: '#F7C59F',
      badgeBg: '#FF6B35',
      badgeText: '#FFFFFF',
      borderColor: '#2EC4B6',
      glowColor: 'rgba(255, 107, 53, 0.4)',
    },
  },
  neon: {
    id: 'neon',
    name: 'Neon Night',
    subtitle: 'Cyberpunk beach party energy',
    bgImage: '/assets/theme-neon.png',
    colors: {
      primary: '#FF006E', // Neon Pink
      secondary: '#8338EC', // Electric Purple
      accent: '#3A86FF', // Cyber Blue
      dark: '#0D0221', // Deep Space
      light: '#F0F0FF', // Ice
      cardBgGradient: ['#0D0221', '#190A38'],
      textPrimary: '#FFFFFF',
      textSecondary: '#F0F0FF',
      badgeBg: '#FF006E',
      badgeText: '#FFFFFF',
      borderColor: '#3A86FF',
      glowColor: 'rgba(255, 0, 110, 0.5)',
    },
  },
  beach: {
    id: 'beach',
    name: 'Beach Vibes',
    subtitle: 'Tropical breeze & palm shadows',
    bgImage: '/assets/theme-beach.png',
    colors: {
      primary: '#06D6A0', // Tropical Green
      secondary: '#FFD166', // Sunshine Yellow
      accent: '#118AB2', // Deep Ocean
      dark: '#073B4C', // Palm Shadow
      light: '#F8FFE5', // Seafoam
      cardBgGradient: ['#073B4C', '#0A4E65'],
      textPrimary: '#FFFFFF',
      textSecondary: '#FFD166',
      badgeBg: '#06D6A0',
      badgeText: '#073B4C',
      borderColor: '#FFD166',
      glowColor: 'rgba(6, 214, 160, 0.4)',
    },
  },
  azulejo: {
    id: 'azulejo',
    name: 'Goa Azulejo',
    subtitle: 'Heritage Portuguese tile geometry',
    bgImage: '/assets/theme-azulejo.png',
    colors: {
      primary: '#1D4ED8', // Cobalt Blue
      secondary: '#F59E0B', // Tile Gold
      accent: '#06B6D4', // Cyan Glaze
      dark: '#0F172A', // Deep Navy
      light: '#F8FAFC', // Porcelain White
      cardBgGradient: ['#0F172A', '#1E293B'],
      textPrimary: '#FFFFFF',
      textSecondary: '#F59E0B',
      badgeBg: '#1D4ED8',
      badgeText: '#FFFFFF',
      borderColor: '#F59E0B',
      glowColor: 'rgba(29, 78, 216, 0.4)',
    },
  },
  moonlight: {
    id: 'moonlight',
    name: 'Moonlit Palms',
    subtitle: 'Midnight tide & silver moonbeams',
    bgImage: '/assets/theme-moonlight.png',
    colors: {
      primary: '#A855F7', // Lunar Violet
      secondary: '#38BDF8', // Starlight Cyan
      accent: '#F43F5E', // Midnight Coral
      dark: '#052E16', // Deep Emerald Night
      light: '#F0FDF4', // Moonbeam Cream
      cardBgGradient: ['#052E16', '#064E3B'],
      textPrimary: '#FFFFFF',
      textSecondary: '#38BDF8',
      badgeBg: '#A855F7',
      badgeText: '#FFFFFF',
      borderColor: '#38BDF8',
      glowColor: 'rgba(168, 85, 247, 0.4)',
    },
  },
};
