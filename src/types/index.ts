export type ThemeId = 'sunset' | 'neon' | 'beach' | 'azulejo' | 'moonlight';

export type CardFormat = 'id-card' | 'pfp';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  dark: string;
  light: string;
  cardBgGradient: [string, string];
  textPrimary: string;
  textSecondary: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
  glowColor: string;
}

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  subtitle: string;
  colors: ThemeColors;
  bgImage: string;
}

export interface UserData {
  name: string;
  stack: string;
  builderTitle: string;
}

export interface SmartCropRect {
  x: number; // 0..1 normalized
  y: number; // 0..1 normalized
  width: number;
  height: number;
  faceDetected: boolean;
}

export interface ImageAdjustments {
  zoom: number; // 0.5 .. 2.0
  offsetX: number; // -100 .. 100 px
  offsetY: number; // -100 .. 100 px
}
