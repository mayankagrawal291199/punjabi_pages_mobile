/**
 * Update Screens to use AppManager
 * This script helps identify and update screen files to use centralized AppManager
 */

// Common patterns to replace
export const REPLACEMENT_PATTERNS = {
  // Import replacements
  imports: {
    // Old theme imports
    "import { COLORS, SIZES, SHADOWS, ANIMATIONS, TYPESIZES } from '../constants/theme';":
      "import { COLORS, FONTS, Navigation, CommonStyles, Utils, wp, hp, sp } from '../utils/AppManager';",

    "import {COLORS, SIZES, SHADOWS, ANIMATIONS, TYPESIZES} from '../constants/theme';":
      "import { COLORS, FONTS, Navigation, CommonStyles, Utils, wp, hp, sp } from '../utils/AppManager';",

    // Navigation service imports
    "import NavigationService from '../utils/NavigationService';":
      '// Navigation now imported from AppManager',

    // Scaling imports
    "import { wp, hp, sp } from '../utils/scaling';":
      '// Scaling now imported from AppManager',

    // DatePicker imports
    "import { DatePicker } from '../components/common';":
      '// DatePicker now imported from AppManager',
  },

  // Style replacements - sizes to responsive
  styles: {
    // Size constants to responsive scaling
    'SIZES.large': 'wp(20)',
    'SIZES.medium': 'wp(15)',
    'SIZES.base': 'wp(10)',
    'SIZES.small': 'wp(8)',
    'SIZES.extraLarge': 'wp(30)',
    'SIZES.radiusLarge': 'wp(15)',
    'SIZES.radiusMedium': 'wp(12)',
    'SIZES.radiusSmall': 'wp(8)',
    'SIZES.radiusXL': 'wp(20)',
    'SIZES.inputHeight': 'hp(50)',
    'SIZES.buttonHeight': 'hp(50)',

    // Typography sizes to responsive
    'SIZES.h1': 'sp(32)',
    'SIZES.h2': 'sp(28)',
    'SIZES.h3': 'sp(24)',
    'SIZES.h4': 'sp(20)',
    'SIZES.h5': 'sp(18)',
    'SIZES.body1': 'sp(16)',
    'SIZES.body2': 'sp(14)',
    'SIZES.caption': 'sp(12)',

    'TYPESIZES.giant': 'sp(36)',
    'TYPESIZES.extraLarge': 'sp(24)',
    'TYPESIZES.large': 'sp(20)',
    'TYPESIZES.medium': 'sp(16)',
    'TYPESIZES.small': 'sp(14)',
    'TYPESIZES.tiny': 'sp(12)',

    // Icon sizes
    'SIZES.iconSmall': 'wp(16)',
    'SIZES.iconMedium': 'wp(20)',
    'SIZES.iconLarge': 'wp(24)',
    'SIZES.iconXL': 'wp(28)',

    // Logo sizes
    'SIZES.logoSmall': 'wp(60)',
    'SIZES.logoMedium': 'wp(80)',
    'SIZES.logoLarge': 'wp(120)',

    // Font weights
    "'bold'": 'FONTS.weights.bold',
    "'600'": 'FONTS.weights.semiBold',
    "'500'": 'FONTS.weights.medium',
    "'400'": 'FONTS.weights.regular',
    "'300'": 'FONTS.weights.light',

    // Shadow replacements
    '...SHADOWS.light': '...CommonStyles.shadow',
    '...SHADOWS.medium': '...CommonStyles.shadow',
    '...SHADOWS.heavy': '...CommonStyles.shadow',
  },

  // Navigation replacements
  navigation: {
    'NavigationService.navigate': 'Navigation.navigate',
    'NavigationService.goBack': 'Navigation.goBack',
    'NavigationService.reset': 'Navigation.reset',
    'NavigationService.replace': 'Navigation.replace',
  },

  // Animation constants to add
  animationConstants: `
// Animation constants
const ANIMATIONS = {
  fast: 200,
  normal: 300,
  slow: 600,
  verySlow: 1000,
};`,

  // Size constants to add
  sizeConstants: `
const SIZES = {
  iconLarge: wp(24),
  iconMedium: wp(20),
  iconSmall: wp(16),
  logoMedium: wp(80),
  logoLarge: wp(120),
};`,
};

// List of screens that need updating
export const SCREENS_TO_UPDATE = [
  'BusinessDetailScreen.js',
  'CategoryDetailScreen.js',
  'EditListingScreen.js',
  'ListingAnalyticsScreen.js',
  'AccountScreen.js',
  'BusinessListingScreen.js',
  'AllListingsScreen.js',
  'EnhancedHomeScreen.js',
  'MyListingsScreen.js',
  'MyReviewsScreen.js',
  'MyLocationScreen.js',
  'MySubscriptionsScreen.js',
  'MyLeadsScreen.js',
  'HelpScreen.js',
  'AddListingScreen.js',
  'ListMyBusinessScreen.js',
  'FavouritesScreen.js',
  'SupportScreen.js',
  'CategoriesScreen.js',
  'PrivacyPolicyScreen.js',
  'TermsConditionsScreen.js',
  'ForgotPasswordScreen.js',
  'PersonalDetailsScreen.js',
];

// Helper function to generate updated import statement
export const generateUpdatedImports = (
  hasNavigation = true,
  hasValidation = false,
  hasDatePicker = false,
) => {
  let imports = ['COLORS', 'FONTS', 'CommonStyles', 'wp', 'hp', 'sp'];

  if (hasNavigation) imports.push('Navigation');
  if (hasValidation) imports.push('Utils');
  if (hasDatePicker) imports.push('DatePicker');

  return `import {
  ${imports.join(',\n  ')},
} from '../utils/AppManager';`;
};

// Helper to check if screen needs specific imports
export const analyzeScreenNeeds = content => {
  return {
    hasNavigation:
      content.includes('NavigationService') ||
      content.includes('.navigate') ||
      content.includes('.goBack'),
    hasValidation:
      content.includes('validateEmail') ||
      content.includes('validatePhone') ||
      content.includes('@') ||
      content.includes('validation'),
    hasDatePicker:
      content.includes('DatePicker') ||
      content.includes('date') ||
      content.includes('calendar'),
    hasAnimations:
      content.includes('Animated') || content.includes('ANIMATIONS'),
    hasSizes: content.includes('SIZES.') || content.includes('TYPESIZES.'),
  };
};

export default {
  REPLACEMENT_PATTERNS,
  SCREENS_TO_UPDATE,
  generateUpdatedImports,
  analyzeScreenNeeds,
};
