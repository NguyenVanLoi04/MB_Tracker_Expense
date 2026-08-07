export const COLORS = {
  // Vibrant Modern Palette
  primary: "#10b981",       // Vibrant Emerald
  primaryDark: "#059669",   // Deep Emerald
  primaryLight: "#d1fae5",  // Soft Mint Tint
  secondary: "#34d399",     // Soft Mint Accent
  accent: "#6366f1",        // Modern Indigo
  accentLight: "#e0e7ff",   // Soft Indigo Tint
  
  // Status Colors
  success: "#10b981",
  danger: "#f43f5e",        // Soft Modern Rose Red
  warning: "#f59e0b",
  info: "#3b82f6",

  // Base Neutrals
  white: "#ffffff",
  black: "#000000",
  transparent: "transparent",
  
  // Slate Gray Scale
  gray: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
  },
  
  // Surface Colors
  background: "#f8fafc",
  card: "#ffffff",
  cardSubtle: "#f1f5f9",
  text: "#0f172a",
  textSecondary: "#475569",
  textLight: "#64748b",
  border: "#e2e8f0",
  
  // Glassmorphism Overlays
  glassWhite: "rgba(255, 255, 255, 0.85)",
  glassDark: "rgba(15, 23, 42, 0.75)",
  glassCard: "rgba(255, 255, 255, 0.65)",
  glassBorder: "rgba(255, 255, 255, 0.2)",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  full: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  md: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  primary: {
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  accent: {
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
};
