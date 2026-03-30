export const colors = {
  // Dark mode base
  background: '#0A0E17',
  surface: '#141B2D',
  surfaceLight: '#1C2541',
  card: '#1E2A45',
  cardBorder: 'rgba(99, 143, 255, 0.15)',

  // Accent gradients
  primary: '#6C63FF',
  primaryLight: '#8B83FF',
  primaryDark: '#4A42DB',
  accent: '#00D4AA',
  accentLight: '#33E0BF',

  // Text
  textPrimary: '#F0F2F5',
  textSecondary: '#8892A8',
  textMuted: '#5A6478',

  // Status
  success: '#00D4AA',
  successBg: 'rgba(0, 212, 170, 0.12)',
  error: '#FF6B6B',
  errorBg: 'rgba(255, 107, 107, 0.12)',
  warning: '#FFB347',
  warningBg: 'rgba(255, 179, 71, 0.12)',

  // Scan overlay
  scanLine: '#00D4AA',
  scanOverlay: 'rgba(10, 14, 23, 0.7)',
  scanCorner: '#6C63FF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const typography = {
  hero: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
  },
  caption: {
    fontSize: 13,
    fontWeight: '400',
  },
  small: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  button: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  glow: {
    shadowColor: '#00D4AA',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 6,
  },
};
