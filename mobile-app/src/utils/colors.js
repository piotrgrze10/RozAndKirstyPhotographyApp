// src/utils/colors.js

export default {
  // Primary brand colors - Matching Parent App peachy theme
  primary: "#E69D86", // Main peachy color (same as Parent App)
  primaryLight: "#F4B8A4", // Lighter peachy shade (from Parent App)
  primaryDark: "#D88B6B", // Darker peachy shade (from Parent App)
  primaryMuted: "#F9E5DD", // Very light peachy background (from Parent App)

  // Secondary colors - Matching Parent App
  secondary: "#F4B8A4", // Lighter peachy shade (from Parent App)
  secondaryLight: "#F9E5DD", // Very light peachy background (from Parent App)
  secondaryDark: "#D88B6B", // Darker peachy shade (from Parent App)

  // Accent colors - Matching Parent App
  accent: "#C97856", // Accent peachy color (from Parent App)
  accentLight: "#F9E5DD", // Very light peachy background
  accentDark: "#D88B6B", // Darker peachy shade

  // Semantic colors - Consistent with Parent App
  success: "#4CAF50", // Same as Parent App
  successLight: "#E8F5E8",
  warning: "#FF9800", // Same as Parent App
  warningLight: "#FFF3E0",
  error: "#F44336", // Same as Parent App
  errorLight: "#FFEBEE",
  info: "#E69D86", // Using peachy primary as info color
  infoLight: "#F9E5DD",

  // Neutral colors - Matching Parent App
  white: "#FFFFFF",
  black: "#000000",
  background: "#FFFFFF",
  surface: "#FFFFFF",
  card: "#FFFFFF",

  // Text colors - Matching Parent App
  textPrimary: "#11181C", // Same as Parent App
  textSecondary: "#687076", // Same as Parent App (icon color)
  textTertiary: "#9BA1A6", // Lighter gray
  textDisabled: "#A0AEC0", // Muted gray
  textInverse: "#FFFFFF",

  // Border colors - Matching Parent App
  border: "#E8E8E8", // Same as Parent App
  borderLight: "#F0F0F0", // Same as Parent App
  borderDark: "#E69D86", // Main peachy color

  // Shadow and overlay - Peachy theme
  shadow: "rgba(230, 157, 134, 0.08)", // Peachy-tinted shadow
  shadowDark: "rgba(230, 157, 134, 0.15)", // Darker peachy shadow
  overlay: "rgba(230, 157, 134, 0.6)", // Peachy overlay

  // Status colors - Peachy theme
  today: "#E69D86", // Peachy for today
  upcoming: "#4CAF50", // Green for upcoming (same as success)
  past: "#9BA1A6", // Muted gray for past

  // Gradient colors - Peachy theme matching Parent App
  gradientStart: "#E69D86", // Main peachy
  gradientEnd: "#F4B8A4", // Lighter peachy
  gradientSecondary: "#F9E5DD", // Very light peachy
  gradientTertiary: "#4CAF50", // Green for success

  // New gradient combinations with peachy theme
  gradientViolet: ["#E69D86", "#F4B8A4"], // Main peachy gradient
  gradientCyan: ["#F4B8A4", "#F9E5DD"], // Light peachy gradient
  gradientAmber: ["#C97856", "#E69D86"], // Accent to primary
  gradientGreen: ["#4CAF50", "#81C784"], // Success gradient
  gradientSunset: ["#E69D86", "#C97856"], // Primary to accent
  gradientOcean: ["#F9E5DD", "#FFFFFF"], // Light peachy to white

  // Legacy colors (keeping for backward compatibility)
  peach: "#E69D86", // Main peachy
  peachLight: "#F4B8A4", // Light peachy
  peachDark: "#D88B6B", // Dark peachy

  // Additional peachy theme colors
  coral: "#E69D86", // Main peachy (keeping coral name for compatibility)
  coralLight: "#F4B8A4", // Light peachy
  coralDark: "#D88B6B", // Dark peachy
  coralMuted: "#F9E5DD", // Very light peachy
  coralVeryLight: "#FEF7F3", // Very very light peachy (from login screen)
  coralAccent: "#C97856", // Accent peachy
};
