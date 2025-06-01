import { Dimensions, Platform, StatusBar } from 'react-native';

const { width, height } = Dimensions.get('window');

// Punjabi-inspired color palette
export const LIGHT_COLORS = {
  // Primary colors inspired by Punjabi culture
  primary: '#FF6B35', // Saffron/Orange
  primaryDark: '#E55A2B',
  primaryLight: '#FF8A5C',
  
  // Secondary colors
  secondary: '#2E8B57', // Deep green
  secondaryDark: '#1F5F3F',
  secondaryLight: '#4CAF50',
  
  // Accent colors
  accent: '#FFD700', // Gold
  accentDark: '#FFC107',
  accentLight: '#FFEB3B',
  
  // Background colors
  background: '#FFFFFF',
  backgroundSecondary: '#F8F9FA',
  backgroundTertiary: '#F1F3F4',
  
  // Surface colors
  surface: '#FFFFFF',
  surfaceSecondary: '#F5F5F5',
  surfaceTertiary: '#EEEEEE',
  
  // Text colors
  text: '#1A1A1A',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textInverse: '#FFFFFF',
  
  // Border colors
  border: '#E0E0E0',
  borderSecondary: '#CCCCCC',
  borderTertiary: '#B0B0B0',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Special colors
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  transparent: 'transparent',
  
  // Gradient colors
  gradientPrimary: ['#FF6B35', '#FF8A5C'],
  gradientSecondary: ['#2E8B57', '#4CAF50'],
  gradientAccent: ['#FFD700', '#FFC107'],
};

export const DARK_COLORS = {
  // Primary colors (slightly muted for dark theme)
  primary: '#FF7043',
  primaryDark: '#E64A19',
  primaryLight: '#FF8A65',
  
  // Secondary colors
  secondary: '#66BB6A',
  secondaryDark: '#388E3C',
  secondaryLight: '#81C784',
  
  // Accent colors
  accent: '#FFD54F',
  accentDark: '#FFC107',
  accentLight: '#FFEB3B',
  
  // Background colors
  background: '#121212',
  backgroundSecondary: '#1E1E1E',
  backgroundTertiary: '#2A2A2A',
  
  // Surface colors
  surface: '#1E1E1E',
  surfaceSecondary: '#2A2A2A',
  surfaceTertiary: '#363636',
  
  // Text colors
  text: '#FFFFFF',
  textSecondary: '#CCCCCC',
  textTertiary: '#999999',
  textInverse: '#1A1A1A',
  
  // Border colors
  border: '#404040',
  borderSecondary: '#555555',
  borderTertiary: '#666666',
  
  // Status colors
  success: '#66BB6A',
  warning: '#FFB74D',
  error: '#EF5350',
  info: '#42A5F5',
  
  // Special colors
  shadow: 'rgba(0, 0, 0, 0.3)',
  overlay: 'rgba(0, 0, 0, 0.7)',
  transparent: 'transparent',
  
  // Gradient colors
  gradientPrimary: ['#FF7043', '#FF8A65'],
  gradientSecondary: ['#66BB6A', '#81C784'],
  gradientAccent: ['#FFD54F', '#FFEB3B'],
};

// Default to light theme
export const COLORS = {
  // Primary colors
  primary: '#FF6B35',
  primaryDark: '#E55A2B',
  primaryLight: '#FF8A65',
  
  // Secondary colors
  secondary: '#4A90E2',
  secondaryDark: '#357ABD',
  secondaryLight: '#6BA3E8',
  
  // Accent colors
  accent: '#F39C12',
  accentDark: '#E67E22',
  accentLight: '#F5B041',
  
  // Background colors
  background: '#FFFFFF',
  surface: '#F8F9FA',
  card: '#FFFFFF',
  
  // Text colors
  text: '#2C3E50',
  textSecondary: '#7F8C8D',
  textTertiary: '#BDC3C7',
  textInverse: '#FFFFFF',
  textLight: '#95A5A6',
  
  // Basic colors
  white: '#FFFFFF',
  black: '#000000',
  gray: '#95A5A6',
  lightGray: '#ECF0F1',
  darkGray: '#34495E',
  
  // Status colors
  success: '#27AE60',
  warning: '#F39C12',
  error: '#E74C3C',
  info: '#3498DB',
  
  // Border colors
  border: '#E1E8ED',
  borderLight: '#F0F3F4',
  
  // Overlay colors
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  
  // Gradient colors
  gradientPrimary: ['#FF6B35', '#E55A2B'] as string[],
  gradientSecondary: ['#4A90E2', '#357ABD'] as string[],
  gradientAccent: ['#F39C12', '#E67E22'] as string[],
} as const;

// Typography
export const FONTS = {
  // Font families
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
  
  // Font sizes
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  h5: 18,
  h6: 16,
  body1: 16,
  body2: 14,
  caption: 12,
  overline: 10,
  
  // Font weights
  weightLight: '300',
  weightRegular: '400',
  weightMedium: '500',
  weightBold: '700',
  weightHeavy: '900',
};

// Spacing system
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

// Border radius
export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  round: 50,
};

// Shadows
export const SHADOWS = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  heavy: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  fab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
};

// Screen dimensions
export const SIZES = {
  // Screen dimensions
  width,
  height,
  
  // Component sizes
  headerHeight: 60,
  tabBarHeight: 80,
  statusBarHeight: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0,
  buttonHeight: 50,
  inputHeight: 50,
  
  // Base size for calculations
  base: 8,
  
  // Spacing
  xs: 4,
  small: 12,
  medium: 16,
  large: 20,
  extraLarge: 32,
  
  // Padding
  paddingXS: 4,
  paddingSmall: 8,
  paddingMedium: 16,
  paddingLarge: 24,
  paddingXL: 32,
  
  // Margin
  marginXS: 4,
  marginSmall: 8,
  marginMedium: 16,
  marginLarge: 24,
  marginXL: 32,
  
  // Icon sizes
  iconXS: 12,
  iconSmall: 16,
  iconMedium: 20,
  iconLarge: 24,
  iconXL: 32,
  iconXXL: 40,
  
  // Logo sizes
  logoSmall: 32,
  logoMedium: 48,
  logoLarge: 64,
  logoXL: 80,
  
  // Font sizes
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  h5: 18,
  h6: 16,
  body1: 16,
  body2: 14,
  caption: 12,
  smallText: 10,
  
  // Border radius
  radiusXS: 4,
  radiusSmall: 8,
  radiusMedium: 12,
  radiusLarge: 16,
  radiusXL: 20,
  radiusXXL: 24,
} as const;

// Animation durations
export const ANIMATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 800,
  
  // Easing
  easeInOut: 'ease-in-out',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  linear: 'linear',
};

// Z-index levels
export const Z_INDEX = {
  background: -1,
  content: 1,
  overlay: 10,
  modal: 100,
  tooltip: 1000,
  notification: 10000,
};

// Theme interface
export interface Theme {
  colors: typeof LIGHT_COLORS;
  fonts: typeof FONTS;
  spacing: typeof SPACING;
  radius: typeof RADIUS;
  shadows: typeof SHADOWS;
  sizes: typeof SIZES;
  animations: typeof ANIMATIONS;
  zIndex: typeof Z_INDEX;
}

export const lightTheme: Theme = {
  colors: LIGHT_COLORS,
  fonts: FONTS,
  spacing: SPACING,
  radius: RADIUS,
  shadows: SHADOWS,
  sizes: SIZES,
  animations: ANIMATIONS,
  zIndex: Z_INDEX,
};

export const darkTheme: Theme = {
  colors: DARK_COLORS,
  fonts: FONTS,
  spacing: SPACING,
  radius: RADIUS,
  shadows: SHADOWS,
  sizes: SIZES,
  animations: ANIMATIONS,
  zIndex: Z_INDEX,
};

// Typography and sizing
export const TYPESIZES = {
  // Global sizes
  base: 8,
  font: 14,
  radius: 12,
  padding: 16,
  margin: 16,

  // Font sizes
  largeTitle: 40,
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  h5: 18,
  body1: 16,
  body2: 14,
  caption: 12,
  smallText: 10,

  // App dimensions
  width,
  height,
  statusBarHeight: Platform.OS === 'ios' ? 44 : 24,
  headerHeight: Platform.OS === 'ios' ? 88 : 64,
  tabBarHeight: Platform.OS === 'ios' ? 83 : 60,
  navigationBarHeight: Platform.OS === 'ios' ? 44 : 56,

  // Spacing scale
  xs: 4,
  small: 8,
  medium: 16,
  large: 24,
  xl: 32,
  xxl: 40,
  extraLarge: 48,

  // Border radius scale
  radiusSmall: 4,
  radiusMedium: 8,
  radiusLarge: 12,
  radiusXL: 16,
  radiusXXL: 24,

  // Icon sizes
  iconXS: 12,
  iconSmall: 16,
  iconMedium: 20,
  iconLarge: 24,
  iconXL: 32,
  iconXXL: 40,

  // Component sizes
  buttonHeight: 48,
  inputHeight: 52,
  cardPadding: 16,
  sectionPadding: 24,

  // Logo sizes
  logoSmall: 32,
  logoMedium: 48,
  logoLarge: 64,
  logoXL: 80,

  // Safe area padding
  safeAreaTop: Platform.OS === 'ios' ? 44 : 24,
  safeAreaBottom: Platform.OS === 'ios' ? 34 : 0,

  // Layout constants
  maxCardWidth: width - 32,
  maxContentWidth: Math.min(width - 32, 400),
  
  // Animation and interaction
  touchableOpacity: 0.7,
  modalPadding: 20,
  
  // Grid and list spacing
  gridGap: 12,
  listItemHeight: 80,
  categoryCardWidth: 150,
  businessCardMinHeight: 200,
};

// Layout constants and patterns
export const LAYOUT = {
  // Container padding
  screenPadding: TYPESIZES.large,
  sectionPadding: TYPESIZES.extraLarge,
  cardPadding: TYPESIZES.medium,
  
  // Common widths
  buttonWidth: width * 0.8,
  modalWidth: width * 0.9,
  popupWidth: width * 0.85,
  
  // Grid systems
  twoColumnGap: TYPESIZES.medium,
  threeColumnGap: TYPESIZES.small,
  
  // Common heights
  headerMinHeight: TYPESIZES.statusBarHeight + 60,
  searchBarHeight: 50,
  tabBarHeight: 60,
  
  // Responsive breakpoints
  mobile: 480,
  tablet: 768,
  desktop: 1024,
};

// Component-specific theme values
export const COMPONENTS = {
  // Buttons
  button: {
    borderRadius: TYPESIZES.radiusMedium,
    height: TYPESIZES.buttonHeight,
    paddingHorizontal: TYPESIZES.large,
  },
  
  // Cards
  card: {
    borderRadius: TYPESIZES.radiusLarge,
    padding: TYPESIZES.cardPadding,
    backgroundColor: COLORS.white,
    ...SHADOWS.card,
  },
  
  // Inputs
  input: {
    borderRadius: TYPESIZES.radiusMedium,
    height: TYPESIZES.inputHeight,
    paddingHorizontal: TYPESIZES.medium,
    backgroundColor: COLORS.lightGray,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  
  // FAB (Floating Action Button)
  fab: {
    size: 56,
    borderRadius: 28,
    bottom: TYPESIZES.extraLarge,
    right: TYPESIZES.large,
    ...SHADOWS.fab,
  },
  
  // Modal
  modal: {
    borderRadius: TYPESIZES.radiusXL,
    padding: TYPESIZES.large,
    backgroundColor: COLORS.white,
  },
  
  // List items
  listItem: {
    minHeight: TYPESIZES.listItemHeight,
    paddingVertical: TYPESIZES.medium,
    paddingHorizontal: TYPESIZES.large,
  },
};

// Text styles for consistency
export const TEXT_STYLES = {
  header: {
    fontSize: TYPESIZES.h3,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subheader: {
    fontSize: TYPESIZES.h5,
    fontWeight: '600',
    color: COLORS.text,
  },
  body: {
    fontSize: TYPESIZES.body1,
    color: COLORS.text,
    lineHeight: 24,
  },
  caption: {
    fontSize: TYPESIZES.caption,
    color: COLORS.textLight,
  },
  button: {
    fontSize: TYPESIZES.body1,
    fontWeight: '600',
    color: COLORS.white,
  },
  link: {
    fontSize: TYPESIZES.body1,
    color: COLORS.primary,
    fontWeight: '600',
  },
};

export default {
  COLORS,
  TYPESIZES,
  SHADOWS,
  ANIMATIONS,
  LAYOUT,
  COMPONENTS,
  TEXT_STYLES,
  lightTheme,
  darkTheme,
}; 