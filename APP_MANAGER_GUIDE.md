# AppManager - Centralized Management System

This guide explains how to use the centralized AppManager system for managing all constants, utilities, navigation, and components in the PunjabiPages React Native application.

## 🚀 **What is AppManager?**

AppManager is a single file (`src/utils/AppManager.js`) that consolidates:

- **Colors** - All color constants
- **Fonts** - Font families, sizes, and weights
- **Images** - Image asset references
- **Navigation** - Navigation service and utilities
- **DatePicker** - Reusable date/time picker component
- **Scaling** - Responsive design utilities (wp, hp, sp)
- **Common Styles** - Reusable style objects
- **Utils** - Utility functions for validation, formatting, etc.

## 📁 **File Structure**

```
src/
├── utils/
│   └── AppManager.js    # 🎯 Single source of truth
├── navigation/
│   └── Route.js         # Updated to use AppManager
├── screens/
│   ├── ExampleScreen.js # Demo implementation
│   └── ...other screens
└── ...
```

## 🎨 **How to Use AppManager**

### **Single Import for Everything**

```javascript
// ✅ Import everything you need from one place
import {
  COLORS, // All colors
  FONTS, // Font families and sizes
  IMAGES, // Image constants
  Navigation, // Navigation service
  DatePicker, // Date picker component
  CommonStyles, // Pre-built styles
  Utils, // Utility functions
  wp,
  hp,
  sp, // Responsive scaling
} from '../utils/AppManager';
```

### **Usage Examples**

#### **Colors**

```javascript
const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.borderlightColor,
  },
  text: {
    color: COLORS.textColor,
  },
});
```

#### **Responsive Scaling**

```javascript
const styles = StyleSheet.create({
  button: {
    width: wp(200), // Responsive width
    height: hp(50), // Responsive height
    padding: wp(15),
  },
  text: {
    fontSize: sp(16), // Responsive font size
    marginBottom: hp(10),
  },
});
```

#### **Images**

```javascript
<Image source={IMAGES.appLogo} style={styles.logo} />
<Image source={IMAGES.profile} style={styles.profileImage} />
```

#### **Navigation**

```javascript
// Navigate to screen
Navigation.navigate('Home', {userId: 123});

// Go back
Navigation.goBack();

// Reset stack
Navigation.reset({
  index: 0,
  routes: [{name: 'Main'}],
});

// Replace current screen
Navigation.replace('Login');
```

#### **DatePicker Component**

```javascript
const [selectedDate, setSelectedDate] = useState(null);

<DatePicker
  selectedDate={selectedDate}
  onDateChange={setSelectedDate}
  placeholder="Select Birth Date"
  maximumDate={new Date()}
  mode="date"
/>;
```

#### **Common Styles**

```javascript
// Use pre-built styles
<View style={[CommonStyles.container, CommonStyles.padding]}>
  <Text style={CommonStyles.title}>My Title</Text>
  <Text style={CommonStyles.bodyText}>Description text</Text>
  <TouchableOpacity style={CommonStyles.button}>
    <Text style={CommonStyles.buttonText}>Submit</Text>
  </TouchableOpacity>
</View>
```

#### **Utility Functions**

```javascript
// Email validation
const isValidEmail = Utils.validateEmail('user@example.com');

// Phone validation
const isValidPhone = Utils.validatePhone('1234567890');

// Format currency
const price = Utils.formatCurrency(1500); // ₹1,500

// Format date
const formattedDate = Utils.formatDate(new Date(), 'DD/MM/YYYY');

// Capitalize text
const capitalized = Utils.capitalize('hello world'); // "Hello world"

// Truncate text
const shortened = Utils.truncate('Very long text...', 20); // "Very long text..."
```

## 🎨 **Available Colors**

```javascript
// Primary App Colors
COLORS.primary; // #FF6B00 (Orange)
COLORS.secondary; // #1A1B1E (Dark Gray)
COLORS.background; // #1A1A1A (Dark Background)
COLORS.white; // #FFFFFF
COLORS.black; // #000000

// Status Colors
COLORS.success; // #4CAF50 (Green)
COLORS.error; // #FF5252 (Red)

// Gray Shades
COLORS.gray; // #E7E8E9
COLORS.grayText; // #979DAD
COLORS.lightGray; // #2A2B2E
// ... and many more gray variations

// Background Colors
COLORS.lightGrayBackground;
COLORS.graybackground;

// Border Colors
COLORS.borderlightColor;
COLORS.textInputBorder;
// ... and more
```

## 📝 **Available Fonts**

```javascript
// Font Families
FONTS.regular; // 'System'
FONTS.medium; // 'System'
FONTS.bold; // 'System'

// Font Sizes
FONTS.sizes.xs; // 10
FONTS.sizes.sm; // 12
FONTS.sizes.md; // 14
FONTS.sizes.lg; // 16
FONTS.sizes.xl; // 18
FONTS.sizes.xxl; // 20
FONTS.sizes.xxxl; // 24
FONTS.sizes.huge; // 28
FONTS.sizes.massive; // 32

// Font Weights
FONTS.weights.light; // '300'
FONTS.weights.regular; // '400'
FONTS.weights.medium; // '500'
FONTS.weights.semiBold; // '600'
FONTS.weights.bold; // '700'
FONTS.weights.extraBold; // '800'
```

## 🖼️ **Available Images**

```javascript
// App Branding
IMAGES.appLogo;
IMAGES.loginLogo;
IMAGES.santmariaText;

// Icons
IMAGES.emailIcon;
IMAGES.passwordIcon;
IMAGES.backIcon;
IMAGES.searchIcon;
IMAGES.notification;
// ... and many more

// Profile Images
IMAGES.profile;
IMAGES.imageProfile;
IMAGES.defaultMan;
IMAGES.placeholder;

// Onboarding
IMAGES.onboarding1;
IMAGES.onboarding2;
IMAGES.onboarding3;
```

## 📐 **Responsive Scaling Functions**

```javascript
// Width percentage - use for widths, horizontal margins/padding
wp(100); // Responsive width based on device width

// Height percentage - use for heights, vertical margins/padding
hp(50); // Responsive height based on device height

// Size percentage - use for font sizes (balanced scaling)
sp(16); // Responsive font size

// Direct scaling functions
scale(100); // Direct width scaling
verticalScale(50); // Direct height scaling
moderateScale(16); // Balanced scaling for fonts
```

## 🎭 **Common Styles Available**

```javascript
CommonStyles.container; // Basic flex container
CommonStyles.centerContainer; // Centered flex container
CommonStyles.row; // Flex row
CommonStyles.spaceBetween; // Space between items
CommonStyles.padding; // Standard padding
CommonStyles.paddingHorizontal;
CommonStyles.paddingVertical;
CommonStyles.shadow; // Standard shadow
CommonStyles.button; // Primary button style
CommonStyles.buttonText; // Button text style
CommonStyles.textInput; // Text input style
CommonStyles.title; // Large title text
CommonStyles.subtitle; // Subtitle text
CommonStyles.bodyText; // Body paragraph text
```

## 🛠️ **Utility Functions Available**

```javascript
Utils.formatDate(date, format); // Format dates
Utils.formatCurrency(amount, symbol); // Format currency
Utils.validateEmail(email); // Email validation
Utils.validatePhone(phone); // Phone validation
Utils.capitalize(string); // Capitalize first letter
Utils.truncate(text, length); // Truncate text
```

## 🧩 **DatePicker Component Props**

| Prop         | Type     | Default       | Description                   |
| ------------ | -------- | ------------- | ----------------------------- |
| selectedDate | Date     | null          | Currently selected date       |
| onDateChange | Function | required      | Callback when date changes    |
| placeholder  | String   | 'Select Date' | Placeholder text              |
| minimumDate  | Date     | undefined     | Minimum selectable date       |
| maximumDate  | Date     | undefined     | Maximum selectable date       |
| mode         | String   | 'date'        | 'date', 'time', or 'datetime' |
| style        | Object   | {}            | Container style overrides     |
| textStyle    | Object   | {}            | Text style overrides          |
| iconColor    | String   | COLORS.gray   | Icon color                    |
| disabled     | Boolean  | false         | Disable picker interaction    |

## 🔧 **Navigation Service Methods**

```javascript
Navigation.navigate(routeName, params); // Navigate to screen
Navigation.goBack(); // Go back
Navigation.reset(resetState); // Reset navigation stack
Navigation.replace(routeName, params); // Replace current screen
Navigation.push(routeName, params); // Push new screen
Navigation.pop(count); // Pop screens from stack
Navigation.popToTop(); // Pop to root
Navigation.getCurrentRouteName(); // Get current route
Navigation.getCurrentRouteParams(); // Get current params
Navigation.isReady(); // Check if navigation ready
```

## 📱 **Complete Screen Example**

```javascript
import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, Alert} from 'react-native';
import {
  COLORS,
  FONTS,
  Navigation,
  DatePicker,
  CommonStyles,
  Utils,
  wp,
  hp,
  sp,
} from '../utils/AppManager';

const MyScreen = () => {
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState(null);

  const handleSubmit = () => {
    if (!Utils.validateEmail(email)) {
      Alert.alert('Error', 'Invalid email');
      return;
    }

    Alert.alert('Success', 'Form submitted!');
    Navigation.navigate('Home');
  };

  return (
    <View style={[CommonStyles.container, CommonStyles.padding]}>
      <Text style={CommonStyles.title}>User Information</Text>

      <TextInput
        style={[CommonStyles.textInput, {marginTop: hp(20)}]}
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
      />

      <DatePicker
        selectedDate={birthDate}
        onDateChange={setBirthDate}
        placeholder="Select birth date"
        maximumDate={new Date()}
        style={{marginTop: hp(15)}}
      />

      <TouchableOpacity
        style={[CommonStyles.button, {marginTop: hp(30)}]}
        onPress={handleSubmit}>
        <Text style={CommonStyles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MyScreen;
```

## ✅ **Migration from Old System**

If you have existing screens using the old import system, update them:

```javascript
// ❌ Old way (multiple imports)
import { COLORS } from '../constants';
import { wp, hp } from '../utils/scaling';
import NavigationService from '../utils/NavigationService';
import { DatePicker } from '../components/common';

// ✅ New way (single import)
import {
  COLORS,
  Navigation,
  DatePicker,
  wp, hp, sp,
} from '../utils/AppManager';

// Update navigation calls
NavigationService.navigate('Home') → Navigation.navigate('Home')
```

## 🎯 **Benefits of AppManager**

1. **Single Source of Truth** - Everything in one place
2. **Consistent Styling** - Unified color and spacing system
3. **Easy Maintenance** - Update once, reflects everywhere
4. **Better Performance** - Reduced import overhead
5. **Type Safety** - Better intellisense and error detection
6. **Cleaner Code** - Fewer import statements
7. **Responsive Design** - Built-in scaling utilities

## 📚 **Best Practices**

1. **Always use AppManager imports** instead of hardcoded values
2. **Use scaling functions** (wp, hp, sp) for all dimensions
3. **Leverage CommonStyles** for consistent UI patterns
4. **Use Utils functions** for common operations
5. **Use Navigation service** for programmatic navigation
6. **Use DatePicker component** instead of custom implementations

## 🔄 **Updating AppManager**

To add new colors, images, or utilities:

1. Open `src/utils/AppManager.js`
2. Add your constants to the appropriate section
3. Export them in the default export at the bottom
4. Use immediately across the app

This centralized system makes your app more maintainable, consistent, and easier to scale! 🚀
