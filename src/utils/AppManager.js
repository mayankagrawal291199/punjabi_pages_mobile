import React, {useState} from 'react';
import {
  Dimensions,
  PixelRatio,
  Platform,
  View,
  Text,
  TouchableOpacity,
  Modal,
  Button,
  DatePickerIOS,
  Alert,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {createNavigationContainerRef} from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

// ============================================================================
// COMPREHENSIVE THEME SYSTEM
// ============================================================================
const {width, height} = Dimensions.get('window');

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
primaryblue:'#1867B2',
  // Special colors
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  transparent: 'transparent',

  // Gradient colors
  // gradientPrimary: ['#FF6B35', '#FF8A5C'],
    gradientPrimary: ['#1867B2', '#1867B2'],

  gradientSecondary: ['#2E8B57', '#4CAF50'],
  gradientAccent: ['#FFD700', '#FFC107'],
};

export const DARK_COLORS = {
  // Primary colors (slightly muted for dark theme)
  primary: '#FF7043',
  primaryDark: '#E64A19',
  primaryLight: '#FF8A65',
primaryblue:'#1867B2',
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
  // textInverse: '#1A1A1A',
textInverse:'#FFFFFF',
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
  // gradientPrimary: ['#FF7043', '#FF8A65'],
  gradientPrimary: ['#1867B2', '#1867B2'],

  // gradientSecondary: ['#66BB6A', '#81C784'],
  gradientSecondary: ['#FF6600', '#FF6600'],
  gradientAccent: ['#FFD54F', '#FFEB3B'],
};

// Default comprehensive color system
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
  backgroundSecondary: '#F8F9FA',
  backgroundTertiary: '#F1F3F4',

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
  borderSecondary: '#CCCCCC',
  borderTertiary: '#B0B0B0',

  // Overlay colors
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  shadow: 'rgba(0, 0, 0, 0.1)',
  transparent: 'transparent',

  // Gradient colors
  gradientPrimary: ['#FF6B35', '#E55A2B'],
  gradientSecondary: ['#4A90E2', '#357ABD'],
  gradientAccent: ['#F39C12', '#E67E22'],

  // Legacy colors for backward compatibility
  grayText: '#7F8C8D',
  grayShade1: '#77777740',
  grayShade2: '#E3E3E3',
  grayShade3: '#E3E6E9',
  grayShade4: '#F0F0F0',
  grayShade5: '#F7F7F7',
  grayShade6: '#f3f1f1',
  grayShade7: '#6E768A',
  grayShade8: '#C2C8CF',
  lightGrayBackground: '#F5F6F8',
  graybackground: '#F5F4F4',
  composerBorder: '#00000014',
  borderlightColor: '#EDEDED',
  textInputBorder: '#C2C8CF',
  borderColorWhite: '#F6F7F7',
  borderbox: '#E2E8EE',
  lineborder: '#DFE6ED',
  headerBottom: '#DFE6ED',
  selectionColor: '#a9a9a9',
  inputText: '#6E768A',
  shadowColor: '#C2C8CF33',
  whiteShade1: '#FFFFFF5A',
  whiteShade2: 'rgba(255,255,255,0.3)',
  whiteShade3: '#0000000D',
  whiteShade4: '#F8F8F8',
  lightWhite: 'rgba(255,255,255,0.26)',
  smallTextColor: '#4B5B6B',
  starTextColor: '#BFBFBF',
  textColor: '#5B5B5F',
  blueShade1: '#F26A6B',
  blueShade2: '#6C51FA',
  lightSkyBlue: '#87CEFA',
  blue: '#50ADE7',
  darkRed: '#9F0F3A',
  red: '#FF5050',
  pink: '#EB4F53',
  pinkdark: '#A52729',
  maroon: '#A52729',
  darkPink: '#C7393D',
  green: '#1D951D',
  purple: '#9F0F3A',
  purpleApp: '#F7F5FE',
  sandColor: '#806054',
  charcoal: '#1F1F1F',
  light_charcoal: '#141414',
  taupe_gray: '#B39386',
  dark_taupe_gray: '#806054',
  darkbuttongrey: '#8c7159',
  blacktabBar2: '#141414',
  blacktabBar: '#202020',
  blackBase1: '#646464',
  blackBase2: '#1f1f1f',
  blackBase3: '#141414',
  blackBase4: '#1A1A1A',
  blackBase5: '#292929',
  blackBase6: '#262626',
  blackBase7: '#383838',
  blackBase8: '#333333',
  blackBase9: '#1C1C1C',
  yellow: '#BBA16F',
  grey: '#313131',
  btnColor: '#444444',
  yellowApp: '#F7C74C',
  lightBlack: 'rgba(0,0,0,0.5)',
  modalBackground: 'rgba(0, 0, 0, 0.75)',
  loaderBackground: 'rgba(0,0,0,0.75)',
};

// ============================================================================
// COMPREHENSIVE TYPOGRAPHY SYSTEM
// ============================================================================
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
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
    extraBold: '800',
    heavy: '900',
  },

  // Legacy weight names for backward compatibility
  weightLight: '300',
  weightRegular: '400',
  weightMedium: '500',
  weightBold: '700',
  weightHeavy: '900',

  // Sizing system
  sizes: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 20,
    xxxl: 24,
    huge: 28,
    massive: 32,
    largeTitle: 40,
  },
};

// ============================================================================
// SPACING & LAYOUT SYSTEM
// ============================================================================
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  round: 50,
};

// ============================================================================
// SHADOW SYSTEM
// ============================================================================
export const SHADOWS = {
  light: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  heavy: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  fab: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
};

// ============================================================================
// RESPONSIVE SCALING SYSTEM
// ============================================================================
const guidelineBaseWidth = 350;
const guidelineBaseHeight = 680;

const scale = size => (width / guidelineBaseWidth) * size;
const verticalScale = size => (height / guidelineBaseHeight) * size;
const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;

export const wp = scale; // width percentage
export const hp = verticalScale; // height percentage
export const sp = moderateScale; // size percentage (for fonts)

// ============================================================================
// COMPREHENSIVE SIZE SYSTEM
// ============================================================================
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
};

// ============================================================================
// TYPOGRAPHY & SIZING (LEGACY SUPPORT)
// ============================================================================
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

// ============================================================================
// ANIMATION SYSTEM
// ============================================================================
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

// ============================================================================
// LAYOUT CONSTANTS
// ============================================================================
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

// ============================================================================
// Z-INDEX SYSTEM
// ============================================================================
export const Z_INDEX = {
  background: -1,
  content: 1,
  overlay: 10,
  modal: 100,
  tooltip: 1000,
  notification: 10000,
};

// ============================================================================
// THEME OBJECTS
// ============================================================================
export const lightTheme = {
  colors: LIGHT_COLORS,
  fonts: FONTS,
  spacing: SPACING,
  radius: RADIUS,
  shadows: SHADOWS,
  sizes: SIZES,
  animations: ANIMATIONS,
  zIndex: Z_INDEX,
};

export const darkTheme = {
  colors: DARK_COLORS,
  fonts: FONTS,
  spacing: SPACING,
  radius: RADIUS,
  shadows: SHADOWS,
  sizes: SIZES,
  animations: ANIMATIONS,
  zIndex: Z_INDEX,
};

// ============================================================================
// COMPONENT PRESETS
// ============================================================================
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

// ============================================================================
// TEXT STYLES
// ============================================================================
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

// ============================================================================
// IMAGES
// ============================================================================
export const IMAGES = {
  // App logos and branding
  appLogo: require('../assets/images/appLogo.png'),
  // loginLogo: require('../assets/images/loginLogo.png'),
  // santmariaText: require('../assets/images/santaMariaText.png'),
  // // Authentication and verification
  // verifyLogo: require('../assets/images/verifyLogo.png'),
  // // Icons
  // emailIcon: require('../assets/images/emailIcon.png'),
  // passwordIcon: require('../assets/images/passwordIcon.png'),
  // backIcon: require('../assets/images/Back.png'),
  // backIconImage: require('../assets/images/backIcon.png'),
  // searchIcon: require('../assets/images/searchIcon.png'),
  // galleryIcon: require('../assets/images/galleryIcon.png'),
  // discountIcon: require('../assets/images/discountIcon.png'),
  // notification: require('../assets/images/notification.png'),
  // phone: require('../assets/images/phone.png'),
  // instagram: require('../assets/images/instagram.png'),
  // logoutIcon: require('../assets/images/logoutIcon.png'),
  // warning: require('../assets/images/warning.png'),
  // drawerBar: require('../assets/images/drawerBar.png'),
  // // Profile and user related
  // profile: require('../assets/images/profile.png'),
  // imageProfile: require('../assets/images/imageProfile.png'),
  // profileEdit: require('../assets/images/profileEdit.png'),
  // defaultMan: require('../assets/images/defaultMan.png'),
  // placeholder: require('../assets/images/placeholderuser.jpeg'),
  // // Navigation and UI
  // calendar: require('../assets/images/calendar.png'),
  // bio: require('../assets/images/bio.png'),
  // location: require('../assets/images/location.png'),
  // home: require('../assets/images/Home.png'),
  // // Onboarding
  // onboarding1: require('../assets/images/onboarding1.png'),
  // onboarding2: require('../assets/images/onboarding2.png'),
  // onboarding3: require('../assets/images/onboarding3.png'),
  // // Default and placeholder images
  // defaultHomeImage: require('../assets/images/defaultHomeImage.png'),
  // defaultEventImage: require('../assets/images/defaultImage.png'),
  // dummyImage: require('../assets/images/dummyImage.png'),
  // nodataImage: require('../assets/images/NodataFound.png'),
  // // Business and services
  // supplier: require('../assets/images/supplier.png'),
  // bikeImage: require('../assets/images/bikeImage.png'),
  // // Discount and promotional
  // discount: require('../assets/images/Discount.png'),
  // discountBanner: require('../assets/images/discountBanner.png'),
  // discountDummy: require('../assets/images/discountDummy.png'),
  // discountCompanyDummy: require('../assets/images/discountCompanyDummy.png'),
  // discountcompanyBanner: require('../assets/images/discountcompanyBanner.png'),
  // // News and events
  // newsevent: require('../assets/images/news.png'),
  // news: require('../assets/images/newsEvent.png'),
  // // Emergency and contacts
  // emergencyBanner: require('../assets/images/emergencyBanner.png'),
  // emergencyContact: require('../assets/images/emergencyContact.png'),
  // // Miscellaneous
  // birthday: require('../assets/images/birthday.png'),
  // unsaved: require('../assets/images/unsaved.png'),
  // saved: require('../assets/images/saved.png'),
  // backImage: require('../assets/images/backImage.png'),
};

// ============================================================================
// NAVIGATION SERVICE
// ============================================================================
class NavigationService {
  constructor() {
    this.navigationRef = createNavigationContainerRef();
  }

  setTopLevelNavigator(navigatorRef) {
    this.navigationRef = navigatorRef;
  }

  navigate(routeName, params = {}) {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.navigate(routeName, params);
    }
  }

  goBack() {
    if (this.navigationRef?.isReady() && this.navigationRef.canGoBack()) {
      this.navigationRef.goBack();
    }
  }

  reset(resetState) {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.reset(resetState);
    }
  }

  replace(routeName, params = {}) {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.dispatch({
        type: 'REPLACE',
        payload: {name: routeName, params},
      });
    }
  }

  push(routeName, params = {}) {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.dispatch({
        type: 'PUSH',
        payload: {name: routeName, params},
      });
    }
  }

  pop(count = 1) {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.dispatch({
        type: 'POP',
        payload: {count},
      });
    }
  }

  popToTop() {
    if (this.navigationRef?.isReady()) {
      this.navigationRef.dispatch({
        type: 'POP_TO_TOP',
      });
    }
  }

  getCurrentRouteName() {
    if (this.navigationRef?.isReady()) {
      return this.navigationRef.getCurrentRoute()?.name;
    }
    return null;
  }

  getCurrentRouteParams() {
    if (this.navigationRef?.isReady()) {
      return this.navigationRef.getCurrentRoute()?.params || {};
    }
    return {};
  }

  isReady() {
    return this.navigationRef?.isReady() || false;
  }
}

export const Navigation = new NavigationService();

// ============================================================================
// DATEPICKER COMPONENT
// ============================================================================
export const DatePicker = ({
  selectedDate,
  onDateChange,
  placeholder = 'Select Date',
  minimumDate,
  maximumDate,
  mode = 'date',
  style,
  textStyle,
  iconColor = COLORS.gray,
  disabled = false,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [tempDate, setTempDate] = useState(selectedDate || new Date());

  const formatDate = date => {
    if (!date) return placeholder;

    const options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };

    if (mode === 'time') {
      return date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
    } else if (mode === 'datetime') {
      return `${date.toLocaleDateString(
        'en-US',
        options,
      )} ${date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}`;
    }

    return date.toLocaleDateString('en-US', options);
  };

  const handleDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
      if (event.type === 'set' && date) {
        setTempDate(date);
        onDateChange(date);
      }
    } else {
      if (date) {
        setTempDate(date);
      }
    }
  };

  const handleConfirm = () => {
    setShowPicker(false);
    onDateChange(tempDate);
  };

  const handleCancel = () => {
    setShowPicker(false);
    setTempDate(selectedDate || new Date());
  };

  const openPicker = () => {
    if (!disabled) {
      setShowPicker(true);
    }
  };

  const renderIOSPicker = () => (
    <Modal
      transparent
      animationType="slide"
      visible={showPicker}
      onRequestClose={handleCancel}>
      <View style={datePickerStyles.modalContainer}>
        <View style={datePickerStyles.modalContent}>
          <View style={datePickerStyles.pickerHeader}>
            <TouchableOpacity
              onPress={handleCancel}
              style={datePickerStyles.headerButton}>
              <Text style={datePickerStyles.headerButtonText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={datePickerStyles.headerTitle}>
              Select{' '}
              {mode === 'date'
                ? 'Date'
                : mode === 'time'
                ? 'Time'
                : 'Date & Time'}
            </Text>
            <TouchableOpacity
              onPress={handleConfirm}
              style={datePickerStyles.headerButton}>
              <Text
                style={[
                  datePickerStyles.headerButtonText,
                  {color: COLORS.primary},
                ]}>
                Done
              </Text>
            </TouchableOpacity>
          </View>
          <DateTimePicker
            value={tempDate}
            mode={mode}
            display="spinner"
            onChange={handleDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
            style={datePickerStyles.picker}
          />
        </View>
      </View>
    </Modal>
  );

  const renderAndroidPicker = () => {
    if (!showPicker) return null;

    return (
      <DateTimePicker
        value={tempDate}
        mode={mode}
        display="default"
        onChange={handleDateChange}
        minimumDate={minimumDate}
        maximumDate={maximumDate}
      />
    );
  };

  return (
    <View>
      <TouchableOpacity
        style={[
          datePickerStyles.container,
          style,
          disabled && datePickerStyles.disabled,
        ]}
        onPress={openPicker}
        disabled={disabled}>
        <Text
          style={[
            datePickerStyles.dateText,
            textStyle,
            !selectedDate && datePickerStyles.placeholderText,
            disabled && datePickerStyles.disabledText,
          ]}>
          {formatDate(selectedDate)}
        </Text>
        <Icon
          name="calendar-outline"
          size={wp(20)}
          color={disabled ? COLORS.grayShade8 : iconColor}
        />
      </TouchableOpacity>

      {Platform.OS === 'ios' ? renderIOSPicker() : renderAndroidPicker()}
    </View>
  );
};

const datePickerStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(15),
    paddingVertical: hp(12),
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: wp(8),
    backgroundColor: COLORS.white,
    minHeight: hp(50),
  },
  disabled: {
    backgroundColor: COLORS.grayShade4,
    borderColor: COLORS.grayShade8,
  },
  dateText: {
    fontSize: sp(14),
    color: COLORS.black,
    flex: 1,
  },
  placeholderText: {
    color: COLORS.grayShade7,
  },
  disabledText: {
    color: COLORS.grayShade8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.overlay,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: wp(20),
    borderTopRightRadius: wp(20),
    paddingBottom: hp(Platform.OS === 'ios' ? 34 : 20),
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(20),
    paddingVertical: hp(15),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerButton: {
    paddingVertical: hp(5),
    paddingHorizontal: wp(10),
  },
  headerButtonText: {
    fontSize: sp(16),
    color: COLORS.primary,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: sp(16),
    fontWeight: '600',
    color: COLORS.black,
  },
  picker: {
    backgroundColor: COLORS.white,
  },
});

// ============================================================================
// COMMON STYLES
// ============================================================================
export const CommonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  padding: {
    padding: wp(20),
  },
  paddingHorizontal: {
    paddingHorizontal: wp(20),
  },
  paddingVertical: {
    paddingVertical: hp(20),
  },
  shadow: SHADOWS.card,
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: hp(12),
    paddingHorizontal: wp(20),
    borderRadius: wp(8),
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.light,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: sp(16),
    fontWeight: FONTS.weights.semiBold,
  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: wp(8),
    paddingHorizontal: wp(15),
    paddingVertical: hp(12),
    fontSize: sp(14),
    color: COLORS.text,
    backgroundColor: COLORS.surface,
  },
  title: {
    fontSize: sp(24),
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  subtitle: {
    fontSize: sp(18),
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.text,
  },
  bodyText: {
    fontSize: sp(14),
    color: COLORS.textSecondary,
    lineHeight: sp(20),
  },
  card: COMPONENTS.card,
});

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
export const Utils = {
  // Format date
  formatDate: (date, format = 'DD/MM/YYYY') => {
    if (!date) return '';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();

    switch (format) {
      case 'DD/MM/YYYY':
        return `${day}/${month}/${year}`;
      case 'MM/DD/YYYY':
        return `${month}/${day}/${year}`;
      case 'YYYY-MM-DD':
        return `${year}-${month}-${day}`;
      default:
        return d.toLocaleDateString();
    }
  },

  // Format currency
  formatCurrency: (amount, symbol = '₹') => {
    if (!amount && amount !== 0) return '';
    return `${symbol}${Number(amount).toLocaleString()}`;
  },

  // Validate email
  validateEmail: email => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  // Validate phone (supports international format)
  validatePhone: phone => {
    // Remove all non-digit characters except + at the beginning
    const cleaned = phone.replace(/[^\d+]/g, '');
    // Check if it starts with + and has 10+ digits, or just has 10+ digits
    const re = /^(\+\d{1,3})?[0-9]{10,}$/;
    return re.test(cleaned);
  },

  // Capitalize first letter
  capitalize: str => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  // Truncate text
  truncate: (text, length = 50) => {
    if (!text) return '';
    return text.length > length ? text.substring(0, length) + '...' : text;
  },
};

// ============================================================================
// EXPORT ALL
// ============================================================================
export default {
  // Core theme objects
  COLORS,
  FONTS,
  SPACING,
  RADIUS,
  SHADOWS,
  SIZES,
  TYPESIZES,
  ANIMATIONS,
  LAYOUT,
  Z_INDEX,
  COMPONENTS,
  TEXT_STYLES,

  // Theme variants
  lightTheme,
  darkTheme,
  LIGHT_COLORS,
  DARK_COLORS,

  // Assets
  IMAGES,

  // Services & Components
  Navigation,
  DatePicker,
  CommonStyles,
  Utils,

  // Responsive scaling
  wp,
  hp,
  sp,
  scale,
  verticalScale,
  moderateScale,
};
