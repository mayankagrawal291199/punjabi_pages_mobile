import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

// Import everything from centralized AppManager
import {
  COLORS,
  FONTS,
  IMAGES,
  Navigation,
  DatePicker,
  CommonStyles,
  Utils,
  wp,
  hp,
  sp,
} from '../utils/AppManager';

const ExampleScreen = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = () => {
    // Validate inputs using Utils
    if (!Utils.validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    if (!Utils.validatePhone(phone)) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    Alert.alert('Success', 'Form submitted successfully!');
  };

  const navigateToHome = () => {
    Navigation.navigate('Home');
  };

  const goBack = () => {
    Navigation.goBack();
  };

  return (
    <ScrollView
      style={[CommonStyles.container, {backgroundColor: COLORS.background}]}>
      {/* Header */}
      <View
        style={[
          CommonStyles.row,
          CommonStyles.spaceBetween,
          CommonStyles.padding,
        ]}>
        <TouchableOpacity onPress={goBack} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={[CommonStyles.title, {color: COLORS.white}]}>
          Example Screen
        </Text>
        <View style={{width: wp(40)}} />
      </View>

      {/* Content Container */}
      <View style={styles.contentContainer}>
        {/* Image Example */}
        <View style={CommonStyles.centerContainer}>
          <Image source={IMAGES.appLogo} style={styles.logo} />
        </View>

        {/* Title and Subtitle */}
        <Text style={[CommonStyles.title, styles.title]}>
          {Utils.capitalize('welcome to app manager')}
        </Text>
        <Text style={[CommonStyles.subtitle, styles.subtitle]}>
          This screen demonstrates all AppManager features
        </Text>

        {/* Form Inputs */}
        <View style={CommonStyles.padding}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={[CommonStyles.textInput, styles.input]}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={[CommonStyles.textInput, styles.input]}
            placeholder="Enter your phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          {/* Date Picker Example */}
          <Text style={styles.label}>Birth Date</Text>
          <DatePicker
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            placeholder="Select your birth date"
            maximumDate={new Date()}
            style={styles.datePicker}
          />

          {/* Time Picker Example */}
          <Text style={styles.label}>Preferred Time</Text>
          <DatePicker
            selectedDate={selectedTime}
            onDateChange={setSelectedTime}
            placeholder="Select preferred time"
            mode="time"
            style={styles.datePicker}
          />

          {/* Information Cards */}
          <View style={[styles.card, CommonStyles.shadow]}>
            <Text style={CommonStyles.subtitle}>User Information</Text>
            <Text style={CommonStyles.bodyText}>
              Email: {email || 'Not provided'}
            </Text>
            <Text style={CommonStyles.bodyText}>
              Phone: {phone || 'Not provided'}
            </Text>
            <Text style={CommonStyles.bodyText}>
              Birth Date:{' '}
              {selectedDate ? Utils.formatDate(selectedDate) : 'Not selected'}
            </Text>
            <Text style={CommonStyles.bodyText}>
              Preferred Time:{' '}
              {selectedTime
                ? selectedTime.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : 'Not selected'}
            </Text>
          </View>

          {/* Currency Example */}
          <View style={[styles.card, CommonStyles.shadow]}>
            <Text style={CommonStyles.subtitle}>Pricing Information</Text>
            <Text style={CommonStyles.bodyText}>
              Base Price: {Utils.formatCurrency(1500)}
            </Text>
            <Text style={CommonStyles.bodyText}>
              Premium Price: {Utils.formatCurrency(2500)}
            </Text>
            <Text style={CommonStyles.bodyText}>
              Discounted Price: {Utils.formatCurrency(1200)}
            </Text>
          </View>

          {/* Text Utilities Example */}
          <View style={[styles.card, CommonStyles.shadow]}>
            <Text style={CommonStyles.subtitle}>Text Utilities</Text>
            <Text style={CommonStyles.bodyText}>
              Original: "this is a very long text that needs to be truncated for
              better display"
            </Text>
            <Text style={CommonStyles.bodyText}>
              Truncated:{' '}
              {Utils.truncate(
                'this is a very long text that needs to be truncated for better display',
                30,
              )}
            </Text>
            <Text style={CommonStyles.bodyText}>
              Capitalized: {Utils.capitalize('hello world')}
            </Text>
          </View>

          {/* Action Buttons */}
          <TouchableOpacity
            style={[CommonStyles.button, styles.submitButton]}
            onPress={handleSubmit}>
            <Text style={CommonStyles.buttonText}>Submit Form</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[CommonStyles.button, styles.navigationButton]}
            onPress={navigateToHome}>
            <Text style={[CommonStyles.buttonText, {color: COLORS.primary}]}>
              Go to Home
            </Text>
          </TouchableOpacity>

          {/* Color Palette Display */}
          <View style={[styles.card, CommonStyles.shadow]}>
            <Text style={CommonStyles.subtitle}>Color Palette</Text>
            <View style={CommonStyles.row}>
              <View
                style={[styles.colorBox, {backgroundColor: COLORS.primary}]}
              />
              <View
                style={[styles.colorBox, {backgroundColor: COLORS.secondary}]}
              />
              <View
                style={[styles.colorBox, {backgroundColor: COLORS.success}]}
              />
              <View
                style={[styles.colorBox, {backgroundColor: COLORS.error}]}
              />
            </View>
          </View>

          {/* Font Sizes Display */}
          <View style={[styles.card, CommonStyles.shadow]}>
            <Text style={CommonStyles.subtitle}>Font Sizes</Text>
            <Text style={{fontSize: FONTS.sizes.xs}}>Extra Small (xs)</Text>
            <Text style={{fontSize: FONTS.sizes.sm}}>Small (sm)</Text>
            <Text style={{fontSize: FONTS.sizes.md}}>Medium (md)</Text>
            <Text style={{fontSize: FONTS.sizes.lg}}>Large (lg)</Text>
            <Text style={{fontSize: FONTS.sizes.xl}}>Extra Large (xl)</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = {
  backButton: {
    padding: wp(8),
    borderRadius: wp(20),
    backgroundColor: COLORS.primary,
  },
  contentContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: wp(20),
    borderTopRightRadius: wp(20),
    marginTop: hp(20),
    paddingTop: hp(20),
  },
  logo: {
    width: wp(100),
    height: wp(100),
    resizeMode: 'contain',
    marginBottom: hp(20),
  },
  title: {
    textAlign: 'center',
    marginBottom: hp(10),
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: hp(30),
    color: COLORS.grayText,
  },
  label: {
    fontSize: sp(14),
    fontWeight: FONTS.weights.medium,
    color: COLORS.black,
    marginBottom: hp(8),
    marginTop: hp(15),
  },
  input: {
    marginBottom: hp(5),
  },
  datePicker: {
    marginBottom: hp(5),
  },
  card: {
    backgroundColor: COLORS.white,
    padding: wp(15),
    borderRadius: wp(10),
    marginVertical: hp(10),
    borderWidth: 1,
    borderColor: COLORS.borderlightColor,
  },
  submitButton: {
    marginTop: hp(20),
    marginBottom: hp(10),
  },
  navigationButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginBottom: hp(30),
  },
  colorBox: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(8),
    marginRight: wp(10),
  },
};

export default ExampleScreen;
