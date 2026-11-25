export interface ThemeColors {
  background: string;
  surface: string;
  surfaceHighlight: string;
  surfaceSuccess: string;
  surfaceDanger: string;
  surfaceWarning: string;
  border: string;
  borderHighlight: string;
  borderSuccess: string;
  borderDanger: string;
  borderWarning: string;
  textPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
  textOnWarning: string;
  textOnSurfaceWarning: string;
  primary: string;
  primaryActive: string;
  help: string;
  success: string;
  danger: string;
  progressTrack: string;
  progressFill: string;
  navBg: string;
  navActiveBg: string;
  navActiveText: string;
  navBorder: string;
  disabledBg: string;
  disabledText: string;
}

export const STANDARD_COLORS: ThemeColors = {
  background: '#F7F9FC',
  surface: '#FFFFFF',
  surfaceHighlight: '#EAF2FC',
  surfaceSuccess: '#E8F5EE',
  surfaceDanger: '#FDECEC',
  surfaceWarning: '#FFF7DC',
  border: '#CCD7E3',
  borderHighlight: '#B7D0EF',
  borderSuccess: '#9FD3B6',
  borderDanger: '#C62828',
  borderWarning: '#D9A31E',
  textPrimary: '#0B2A4A',
  textSecondary: '#4D6478',
  textOnPrimary: '#FFFFFF',
  textOnWarning: '#0B2A4A',
  textOnSurfaceWarning: '#0B2A4A',
  primary: '#1F6FD1',
  primaryActive: '#1456A0',
  help: '#FFC83D',
  success: '#2E8B57',
  danger: '#C62828',
  progressTrack: '#D8E0E8',
  progressFill: '#1F6FD1',
  navBg: '#FFFFFF',
  navActiveBg: '#EAF2FC',
  navActiveText: '#1456A0',
  navBorder: '#CCD7E3',
  disabledBg: '#D8E0E8',
  disabledText: '#4D6478',
};

export const HIGH_CONTRAST_COLORS: ThemeColors = {
  background: '#000000',
  surface: '#000000',
  surfaceHighlight: '#000000',
  surfaceSuccess: '#000000',
  surfaceDanger: '#000000',
  surfaceWarning: '#000000',
  border: '#FFFFFF',
  borderHighlight: '#FFC83D',
  borderSuccess: '#2E8B57',
  borderDanger: '#FFC83D',
  borderWarning: '#FFC83D',
  textPrimary: '#FFFFFF',
  textSecondary: '#FFC83D',
  textOnPrimary: '#000000',
  textOnWarning: '#000000',
  textOnSurfaceWarning: '#FFC83D',
  primary: '#FFC83D',
  primaryActive: '#FFC83D',
  help: '#FFC83D',
  success: '#2E8B57',
  danger: '#C62828',
  progressTrack: '#333333',
  progressFill: '#FFC83D',
  navBg: '#000000',
  navActiveBg: '#FFC83D',
  navActiveText: '#000000',
  navBorder: '#FFC83D',
  disabledBg: '#333333',
  disabledText: '#AAAAAA',
};

export const FONT_FAMILY = {
  regular: 'AtkinsonHyperlegible_400Regular',
  bold: 'AtkinsonHyperlegible_700Bold',
};

export interface TypographyScale {
  title: number;
  subtitle: number;
  cardTitle: number;
  body: number;
  button: number;
  label: number;
  small: number;
}

export function getTypographyScale(largeText: boolean): TypographyScale {
  const factor = largeText ? 1.28 : 1;
  return {
    title: Math.round(30 * factor),
    subtitle: Math.round(24 * factor),
    cardTitle: Math.round(21 * factor),
    body: Math.round(19 * factor),
    button: Math.round(21 * factor),
    label: Math.round(18 * factor),
    small: Math.round(16 * factor),
  };
}

export const SPACING = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
};

export const RADIUS = {
  input: 16,
  button: 16,
  card: 24,
  pill: 999,
};
