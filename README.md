# PunjabiPages - Business Directory App

A beautiful, modern React Native business directory app with Punjabi cultural theming, dark/light mode support, and animated UI components.

## 🎨 Features

### 🌟 Core Features

- **Business Directory**: Browse and discover local Punjabi businesses
- **Categories**: Organized business categories with beautiful icons
- **Favorites**: Save and manage favorite businesses
- **Business Listings**: Add and manage business listings with premium plans
- **User Accounts**: Complete user profile and account management

### 🎭 Theme System

- **Dual Theme Support**: Light and Dark mode with smooth transitions
- **Punjabi-Inspired Colors**: Saffron orange, deep green, and gold accents
- **Cultural Design**: Colors and patterns inspired by Punjabi heritage
- **Automatic Theme Detection**: Follows system theme preferences
- **Manual Theme Toggle**: Easy switching between themes

### ✨ UI/UX Enhancements

- **Animated Bottom Navigation**: 3D-style animated tab bar with elevated center button
- **Smooth Animations**: Spring animations, fade effects, and slide transitions
- **Modern Design**: Card-based layouts with shadows and gradients
- **Responsive Layout**: Optimized for different screen sizes
- **Interactive Elements**: Haptic feedback and smooth touch responses

### 🔒 Security Features

- **Encrypted Storage**: All user data and preferences stored securely using encrypted storage
- **Secure Theme Persistence**: Theme preferences encrypted and stored locally
- **Data Protection**: User authentication tokens and sensitive data encrypted at rest

### 🎯 Navigation

- **Bottom Tab Navigation**: 5 main sections with animated transitions
  - Home: Featured businesses and quick categories
  - Categories: Grid view of all business categories
  - Add Listing: Business registration with plan selection
  - Favorites: Saved businesses with management options
  - Account: User profile and app settings

## 🛠️ Technical Stack

- **React Native**: Cross-platform mobile development
- **React Navigation**: Navigation system with bottom tabs
- **TypeScript**: Type-safe development
- **React Native Vector Icons**: Material Design icons
- **Linear Gradient**: Beautiful gradient effects
- **Encrypted Storage**: Secure data persistence with encryption
- **Animated API**: Smooth animations and transitions

## 🔒 Storage & Security

The app uses `react-native-encrypted-storage` for secure data persistence:

- **Encrypted Storage**: All sensitive data is encrypted before storage
- **Secure Key Management**: Storage keys are centrally managed
- **Type-Safe Operations**: TypeScript interfaces for storage operations
- **Error Handling**: Comprehensive error handling for storage operations

### Storage Utility Usage

```typescript
import { SecureStorage, STORAGE_KEYS } from '../utils/storage';

// Store encrypted data
await SecureStorage.setItem(STORAGE_KEYS.THEME, 'dark');

// Retrieve encrypted data
const theme = await SecureStorage.getItem(STORAGE_KEYS.THEME);

// Store objects securely
await SecureStorage.setObject(STORAGE_KEYS.USER_DATA, userObject);

// Retrieve objects securely
const userData = await SecureStorage.getObject(STORAGE_KEYS.USER_DATA);
```

## 🎨 Color Palette

### Light Theme

- **Primary**: `#FF6B35` (Saffron Orange)
- **Secondary**: `#2E8B57` (Deep Green)
- **Accent**: `#FFD700` (Gold)
- **Background**: `#FFFFFF` (White)
- **Surface**: `#F8F9FA` (Light Gray)

### Dark Theme

- **Primary**: `#FF8A5C` (Light Saffron)
- **Secondary**: `#4CAF50` (Light Green)
- **Accent**: `#FFC107` (Amber)
- **Background**: `#121212` (Dark Gray)
- **Surface**: `#1E1E1E` (Dark Surface)

## 📱 App Icons

Custom Punjabi-themed app icons have been generated for both platforms:

### Android Icons

- Multiple density support (mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi)
- Adaptive icon support with round variants
- Gradient design with cultural elements

### iOS Icons

- Complete icon set for all iOS requirements
- Retina display support (@2x, @3x)
- App Store ready (1024x1024)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- React Native CLI
- Xcode (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd PunjabiPages
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install iOS dependencies**

   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the app**

   For iOS:

   ```bash
   npm run ios
   ```

   For Android:

   ```bash
   npm run android
   ```

## 🎯 Project Structure

```
src/
├── components/          # Reusable UI components
├── constants/          # Theme and configuration constants
├── contexts/           # React contexts (Theme, etc.)
├── navigation/         # Navigation configuration
├── screens/           # App screens
└── utils/             # Utility functions and storage

scripts/               # Build and utility scripts
├── generate-icons.js  # Icon generation script
└── convert-icons.js   # Icon conversion guide
```

## 🎨 Theme Usage

The app uses a comprehensive theme system that can be easily customized:

```typescript
import {useTheme} from '../contexts/ThemeContext';

const MyComponent = () => {
  const {theme, isDarkMode, toggleTheme} = useTheme();

  return (
    <View style={{backgroundColor: theme.colors.background}}>
      <Text style={{color: theme.colors.text}}>Hello World</Text>
    </View>
  );
};
```

## 🔧 Customization

### Adding New Colors

Edit `src/constants/theme.ts` to add new colors to the theme system.

### Creating New Animations

Use the React Native Animated API with the existing animation patterns in the screens.

### Adding New Icons

Use the icon generation script to create new app icons:

```bash
node scripts/generate-icons.js
```

### Extending Secure Storage

Add new storage keys to `src/utils/storage.ts`:

```typescript
export const STORAGE_KEYS = {
  // ... existing keys
  NEW_KEY: '@punjabi_pages_new_key',
} as const;
```

## 📱 Screens Overview

### Home Screen

- Featured businesses with premium badges
- Quick category navigation
- Search functionality
- Location-based content

### Categories Screen

- Grid layout of business categories
- Animated category cards
- Search and filter options

### Add Listing Screen

- Two-step business registration
- Plan selection (Free/Premium)
- Form validation and file uploads

### Favorites Screen

- Saved business management
- Remove favorites functionality
- Empty state with call-to-action

### Account Screen

- User profile information
- Theme toggle
- Business management options
- App settings and support

## 🎭 Animation System

The app features a comprehensive animation system:

- **Spring Animations**: Natural feeling transitions
- **Staggered Animations**: Sequential element appearances
- **Gesture Animations**: Interactive touch responses
- **Theme Transitions**: Smooth color changes

## 🌍 Localization Ready

The app structure supports easy localization for multiple languages including:

- English
- Punjabi (Gurmukhi)
- Hindi
- Urdu

## 🔒 Privacy & Security

- Secure user data handling
- Privacy policy integration
- Terms and conditions
- Account deletion options

## 📈 Performance Optimizations

- Lazy loading of images
- Optimized animations with native driver
- Efficient state management
- Memory leak prevention

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Punjabi community for cultural inspiration
- React Native team for the amazing framework
- Material Design for icon guidelines
- Open source community for various packages

## 📞 Support

For support and questions:

- Email: support@punjabiPages.com
- GitHub Issues: [Create an issue](https://github.com/your-repo/issues)

---

**Made with ❤️ for the Punjabi community**
