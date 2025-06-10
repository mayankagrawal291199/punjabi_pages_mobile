# Navigation Setup and Organization

This document outlines the organized navigation structure and component usage for the PunjabiPages React Native application.

## File Structure

```
src/
├── constants/
│   ├── colors.js       # Color constants
│   ├── images.js       # Image constants
│   ├── fonts.js        # Font constants
│   └── index.js        # Export all constants
├── utils/
│   ├── scaling.js      # Responsive scaling utilities
│   └── NavigationService.js # Navigation service utility
├── navigation/
│   └── Route.js        # Main navigation setup
├── components/
│   ├── DatePicker.js   # Reusable DatePicker component
│   └── common/
│       └── index.js    # Common components export
```

## Constants Usage

### Colors

```javascript
import {COLORS} from '../constants';

// Usage examples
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

### Images

```javascript
import {IMAGES} from '../constants';

// Usage example
<Image source={IMAGES.appLogo} style={styles.logo} />;
```

### Fonts

```javascript
import {FONTS} from '../constants';

// Usage example
const styles = StyleSheet.create({
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
  },
});
```

## Responsive Scaling

Import and use scaling utilities for responsive design:

```javascript
import {wp, hp, sp} from '../utils/scaling';

const styles = StyleSheet.create({
  container: {
    width: wp(300), // Width percentage
    height: hp(200), // Height percentage
    paddingHorizontal: wp(20),
  },
  text: {
    fontSize: sp(16), // Size percentage (for fonts)
    marginBottom: hp(10),
  },
});
```

## Navigation Structure

### Customer App Flow

1. **Initial Screens**: SplashScreen → Onboarding
2. **Authentication**: LoginScreen → SignUpScreen → PersonalDetails
3. **Setup Flow**: SelectLocation → SelectCuisine → ChefAvailability → DietaryPlanScreen → FoodType
4. **Main App**: CustomerTabNavigator (Home, My Booking, Help, Profile)
5. **Booking Flow**: SelectCuisineScreen → SelectLocationScreen → SelectDateScreen → ChefListScreen → ChefDetailScreen → ReviewBookingScreen → OrderBookingScreen

### Partner/Chef App Flow

1. **Authentication**: PartnerLoginScreen → PartnerSignUpScreen → PartnerSetPasswordScreen
2. **Setup**: PartnerProfileDetailsScreen → PartnerVerifyScreen
3. **Main App**: PartnerTabNavigator (Home, My Booking, Help, Profile)

### Navigation Usage

```javascript
import NavigationService from '../utils/NavigationService';

// Navigate to a screen
NavigationService.navigate('Home', {userId: 123});

// Go back
NavigationService.goBack();

// Reset navigation stack
NavigationService.reset({
  index: 0,
  routes: [{name: 'Home'}],
});

// Replace current screen
NavigationService.replace('Login');
```

## DatePicker Component

### Basic Usage

```javascript
import {DatePicker} from '../components/common';

function MyScreen() {
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <DatePicker
      selectedDate={selectedDate}
      onDateChange={setSelectedDate}
      placeholder="Select Birth Date"
      minimumDate={new Date('1950-01-01')}
      maximumDate={new Date()}
    />
  );
}
```

### DatePicker Props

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

### DatePicker Examples

#### Date Selection

```javascript
<DatePicker
  selectedDate={birthDate}
  onDateChange={setBirthDate}
  placeholder="Select Birth Date"
  mode="date"
  maximumDate={new Date()}
/>
```

#### Time Selection

```javascript
<DatePicker
  selectedDate={appointmentTime}
  onDateChange={setAppointmentTime}
  placeholder="Select Time"
  mode="time"
/>
```

#### DateTime Selection

```javascript
<DatePicker
  selectedDate={meetingDateTime}
  onDateChange={setMeetingDateTime}
  placeholder="Select Date & Time"
  mode="datetime"
  minimumDate={new Date()}
/>
```

#### Custom Styling

```javascript
<DatePicker
  selectedDate={date}
  onDateChange={setDate}
  style={{
    borderColor: COLORS.primary,
    borderRadius: wp(12),
  }}
  textStyle={{
    color: COLORS.primary,
    fontSize: sp(16),
  }}
  iconColor={COLORS.primary}
/>
```

## Tab Navigation

### Customer Tab Navigator

- **Home**: Main dashboard
- **My Booking**: User's booking history and current bookings
- **Help**: Support and help center
- **Profile**: User profile and settings

### Partner Tab Navigator

- **Home**: Partner dashboard with earnings and stats
- **My Booking**: Partner's assigned bookings
- **Help**: Partner support
- **Profile**: Partner profile and business settings

## Screen Organization

Screens are organized by functionality:

- **Auth screens**: `/screens/auth/`
- **Booking flow**: `/screens/booking/`
- **Partner screens**: `/screens/Partner*`
- **Main screens**: `/screens/`

## Best Practices

1. **Use constants**: Always use COLORS, IMAGES, and FONTS from constants
2. **Responsive design**: Use scaling utilities (wp, hp, sp) for all dimensions
3. **Navigation**: Use NavigationService for programmatic navigation
4. **Component reuse**: Use common components like DatePicker
5. **Consistent styling**: Follow the established design patterns

## Adding New Screens

1. Create the screen component in appropriate directory
2. Add import to `Route.js`
3. Add Stack.Screen to StackNavigator
4. Update navigation flow if needed

Example:

```javascript
// In Route.js
import NewScreen from '../screens/NewScreen';

// In StackNavigator
<Stack.Screen
  name="NewScreen"
  component={NewScreen}
  options={defaultScreenOptions}
/>;
```

## Dependencies

Make sure these packages are installed:

- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-navigation/bottom-tabs`
- `@react-native-community/datetimepicker`
- `react-native-vector-icons`
- `react-native-toast-message`
