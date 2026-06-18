/**
 * MinaDent design tokens (P7 Foundation Contract).
 * Single source of truth for color, spacing, radius and typography.
 * No raw hex/spacing values should appear in screens or components.
 */

export const palette = {
  primary: '#0B7285',
  primaryDark: '#095C6B',
  primarySoft: '#E3F2F4',
  accent: '#1098AD',
  ink: '#11212D',
  inkMuted: '#5A6B76',
  inkFaint: '#8A98A2',
  surface: '#FFFFFF',
  surfaceMuted: '#F4F7F8',
  background: '#EEF3F5',
  border: '#DCE5E8',
  success: '#2B8A3E',
  successSoft: '#E6F4EA',
  warning: '#E8A317',
  warningSoft: '#FBF1DA',
  danger: '#C92A2A',
  dangerSoft: '#FBE7E7',
  info: '#1971C2',
  infoSoft: '#E3F0FB',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
} as const;

export const fontFamily = {
  regular: 'Vazirmatn_400Regular',
  medium: 'Vazirmatn_500Medium',
  bold: 'Vazirmatn_700Bold',
} as const;

export const shadow = {
  card: {
    shadowColor: '#1A2B33',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
} as const;

export type Palette = typeof palette;
