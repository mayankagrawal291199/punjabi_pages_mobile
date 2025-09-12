import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PunjabiPagesLogo from '../components/PunjabiPagesLogo';
import {
  COLORS,
  FONTS,
  Navigation,
  CommonStyles,
  Utils,
  wp,
  hp,
  sp,
  IMAGES,
} from '../utils/AppManager';
import {useTheme} from '../contexts/ThemeContext';
import Request from '../api/Request';

// Animation constants
const ANIMATIONS = {
  fast: 200,
  normal: 300,
  slow: 600,
  verySlow: 1000,
};

const SIZES = {
  logoMedium: wp(80),
  iconMedium: wp(20),
  iconLarge: wp(24),
};

export const SignUpScreen = ({onSignUp, onNavigateToLogin, navigation}) => {
  const {theme} = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const [passwordStrength, setPasswordStrength] = useState(null);

  // Password strength validation function
  const validatePasswordStrength = password => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const isValid =
      hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;

    return {
      isValid,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar,
    };
  };

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const logoScaleAnim = useRef(new Animated.Value(0.8)).current;
  const formSlideAnim = useRef(new Animated.Value(100)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const entranceAnimation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: ANIMATIONS.verySlow,
        useNativeDriver: true,
      }),
      Animated.spring(logoScaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
      Animated.timing(formSlideAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        delay: ANIMATIONS.normal,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    entranceAnimation.start();
  }, []);

  const updateFormData = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));

    // Check password strength when password changes
    if (field === 'password') {
      const strength = validatePasswordStrength(value);
      setPasswordStrength(strength);
    }
  };

  // Format phone number as user types
  const formatPhoneNumber = text => {
    // Remove all non-digit characters
    const cleaned = text.replace(/\D/g, '');

    // If it starts with 91 (India), add +91
    if (cleaned.startsWith('91') && cleaned.length >= 12) {
      return `+${cleaned}`;
    }
    // If it's 10 digits and doesn't start with +, assume it's Indian number
    else if (cleaned.length === 10 && !text.startsWith('+')) {
      return `+91${cleaned}`;
    }
    // If it already starts with +, keep as is
    else if (text.startsWith('+')) {
      return text;
    }
    // Otherwise, just return the cleaned number
    return cleaned;
  };

  const validateForm = () => {
    const {name, email, phone, password, confirmPassword} = formData;

    if (!name.trim()) {
      Alert.alert('Validation Error', 'Name is required');
      return false;
    }

    // Use AppManager Utils for validation
    if (!Utils.validateEmail(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return false;
    }

    if (!Utils.validatePhone(phone)) {
      Alert.alert('Validation Error', 'Please enter a valid phone number');
      return false;
    }

    if (!password || password.length < 6) {
      Alert.alert(
        'Validation Error',
        'Password must be at least 6 characters long',
      );
      return false;
    }

    // Check password strength
    if (passwordStrength && !passwordStrength.isValid) {
      Alert.alert(
        'Validation Error',
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
      );
      return false;
    }

    if (password !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match');
      return false;
    }
    if (!agreedToTerms) {
      Alert.alert(
        'Terms & Conditions',
        'Please agree to the terms and conditions',
      );
      return false;
    }

    return true;
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
      };

      console.log('SignUp request data:', userData);

      const response = await Request.post('auth/register', userData);
      console.log('SignUp response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to create account. Please try again.',
        );
        return;
      }

      // Check if registration was successful (status 201)
      if (response && response.user) {
        Alert.alert(
          'Success',
          response.message ||
            'Account created successfully! Please check your email for verification.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Navigate to email verification screen
                if (navigation) {
                  navigation.navigate('EmailVerificationScreen', {
                    email: formData.email,
                    userId: response.user.id,
                  });
                }
              },
            },
          ],
        );
      } else {
        // Handle unsuccessful registration
        Alert.alert(
          'Error',
          response?.message || 'Failed to create account. Please try again.',
        );
      }
    } catch (error) {
      console.error('SignUp error:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to create account. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    if (onNavigateToLogin) {
      onNavigateToLogin();
    } else if (navigation) {
      navigation.navigate('LoginScreen');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.primary}
      />
      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.gradient}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Header Section */}
          <Animated.View
            style={[
              styles.headerSection,
              {
                opacity: fadeAnim,
                transform: [{translateY: slideAnim}, {scale: logoScaleAnim}],
              },
            ]}>
            <Image
              source={IMAGES.appLogo}
              style={{
                height: hp(80),
                width: hp(80),
                backgroundColor: COLORS.white,
                borderRadius: 200,
                padding: 10,
              }}
            />

            {/* <PunjabiPagesLogo size={SIZES.logoMedium} showText={false} /> */}
            <Text
              style={[styles.welcomeText, {color: theme.colors.textInverse}]}>
              Join Punjabi Pages
            </Text>
            <Text
              style={[styles.subtitleText, {color: theme.colors.textInverse}]}>
              Create your account to get started
            </Text>
          </Animated.View>

          {/* Form Section */}
          <Animated.View
            style={[
              styles.formSection,
              {
                opacity: fadeAnim,
                transform: [{translateY: formSlideAnim}],
              },
            ]}>
            <View
              style={[
                styles.formContainer,
                {backgroundColor: theme.colors.surface},
              ]}>
              {/* Name Input */}
              <View style={styles.inputContainer}>
                <Icon
                  name="person"
                  size={SIZES.iconMedium}
                  color={COLORS.grayShade7}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: COLORS.black}]}
                  placeholder="Full Name"
                  placeholderTextColor={COLORS.grayShade7}
                  value={formData.name}
                  onChangeText={text => updateFormData('name', text)}
                  autoCapitalize="words"
                />
              </View>

              {/* Email Input */}
              <View style={styles.inputContainer}>
                <Icon
                  name="email"
                  size={SIZES.iconMedium}
                  color={COLORS.grayShade7}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: COLORS.black}]}
                  placeholder="Email Address"
                  placeholderTextColor={COLORS.grayShade7}
                  value={formData.email}
                  onChangeText={text => updateFormData('email', text)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Phone Input */}
              <View style={styles.inputContainer}>
                <Icon
                  name="phone"
                  size={SIZES.iconMedium}
                  color={COLORS.grayShade7}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: COLORS.black}]}
                  placeholder="Phone Number (e.g., +9189839434343)"
                  placeholderTextColor={COLORS.grayShade7}
                  value={formData.phone}
                  onChangeText={text =>
                    updateFormData('phone', formatPhoneNumber(text))
                  }
                  keyboardType="phone-pad"
                />
              </View>

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <Icon
                  name="lock"
                  size={SIZES.iconMedium}
                  color={COLORS.grayShade7}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: COLORS.black}]}
                  placeholder="Password"
                  placeholderTextColor={COLORS.grayShade7}
                  value={formData.password}
                  onChangeText={text => updateFormData('password', text)}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}>
                  <Icon
                    name={showPassword ? 'visibility' : 'visibility-off'}
                    size={SIZES.iconMedium}
                    color={COLORS.grayShade7}
                  />
                </TouchableOpacity>
              </View>

              {/* Password Strength Indicator */}
              {formData.password && passwordStrength && (
                <View style={styles.passwordStrengthContainer}>
                  <Text
                    style={[
                      styles.passwordStrengthText,
                      {color: theme.colors.text},
                    ]}>
                    Password Strength: {passwordStrength.strengthText}
                  </Text>
                  <View style={styles.strengthBar}>
                    <View
                      style={[
                        styles.strengthFill,
                        {
                          width: `${(passwordStrength.strength / 5) * 100}%`,
                          backgroundColor:
                            passwordStrength.strength <= 2
                              ? '#FF3B30'
                              : passwordStrength.strength <= 4
                              ? '#FF9500'
                              : '#34C759',
                        },
                      ]}
                    />
                  </View>
                </View>
              )}

              {/* Confirm Password Input */}
              <View style={styles.inputContainer}>
                <Icon
                  name="lock"
                  size={SIZES.iconMedium}
                  color={COLORS.grayShade7}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: COLORS.black}]}
                  placeholder="Confirm Password"
                  placeholderTextColor={COLORS.grayShade7}
                  value={formData.confirmPassword}
                  onChangeText={text => updateFormData('confirmPassword', text)}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Icon
                    name={showConfirmPassword ? 'visibility' : 'visibility-off'}
                    size={SIZES.iconMedium}
                    color={COLORS.grayShade7}
                  />
                </TouchableOpacity>
              </View>

              {/* Terms & Conditions */}
              <TouchableOpacity
                style={styles.termsContainer}
                onPress={() => setAgreedToTerms(!agreedToTerms)}>
                <View
                  style={[styles.checkbox, agreedToTerms && styles.checkedBox]}>
                  {agreedToTerms && (
                    <Icon name="check" size={wp(12)} color={COLORS.white} />
                  )}
                </View>
                <Text style={[styles.termsText, {color: theme.colors.text}]}>
                  I agree to the{' '}
                  <Text style={styles.linkText}>Terms & Conditions</Text> and{' '}
                  <Text style={styles.linkText}>Privacy Policy</Text>
                </Text>
              </TouchableOpacity>

              {/* Sign Up Button */}
              <Animated.View style={{transform: [{scale: buttonScaleAnim}]}}>
                <TouchableOpacity
                  style={[
                    styles.signUpButton,
                    {backgroundColor: theme.colors.primary},
                    isLoading && styles.disabledButton,
                  ]}
                  onPress={handleSignUp}
                  disabled={isLoading}>
                  {isLoading ? (
                    <Text style={styles.buttonText}>Creating Account...</Text>
                  ) : (
                    <Text style={styles.buttonText}>Create Account</Text>
                  )}
                </TouchableOpacity>
              </Animated.View>

              {/* Login Link */}
              <View style={styles.loginLinkContainer}>
                <Text
                  style={[
                    styles.normalText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Already have an account?{' '}
                </Text>
                <TouchableOpacity onPress={handleBackToLogin}>
                  <Text
                    style={[styles.linkText, {color: theme.colors.primary}]}>
                    Sign In
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: wp(20),
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: hp(60),
    paddingBottom: hp(30),
  },
  welcomeText: {
    fontSize: sp(28),
    fontWeight: FONTS.weights.bold,
    textAlign: 'center',
    marginTop: hp(15),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 2,
  },
  subtitleText: {
    fontSize: sp(16),
    textAlign: 'center',
    marginTop: hp(8),
    opacity: 0.9,
  },
  formSection: {
    flex: 1,
  },
  formContainer: {
    borderRadius: wp(20),
    padding: wp(20),
    marginHorizontal: wp(10),
    ...CommonStyles.shadow,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(15),
  },
  halfWidth: {
    width: '48%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: wp(12),
    paddingHorizontal: wp(15),
    marginBottom: hp(15),
    backgroundColor: COLORS.surface,
  },
  inputIcon: {
    marginRight: wp(10),
  },
  textInput: {
    flex: 1,
    fontSize: sp(16),
    paddingVertical: hp(15),
    color: COLORS.text,
  },
  eyeIcon: {
    padding: wp(5),
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(20),
    paddingHorizontal: wp(5),
  },
  checkbox: {
    width: wp(20),
    height: wp(20),
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: wp(4),
    marginRight: wp(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  termsText: {
    fontSize: sp(14),
    flex: 1,
    lineHeight: sp(20),
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: FONTS.weights.semiBold,
  },
  signUpButton: {
    paddingVertical: hp(16),
    borderRadius: wp(12),
    alignItems: 'center',
    marginBottom: hp(20),
    ...CommonStyles.shadow,
  },
  disabledButton: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: sp(18),
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  loginLinkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: hp(10),
  },
  normalText: {
    fontSize: sp(16),
  },
  passwordStrengthContainer: {
    marginBottom: hp(15),
    paddingHorizontal: wp(5),
  },
  passwordStrengthText: {
    fontSize: sp(12),
    marginBottom: hp(5),
  },
  strengthBar: {
    height: hp(4),
    backgroundColor: COLORS.border,
    borderRadius: wp(2),
    overflow: 'hidden',
  },
  strengthFill: {
    height: '100%',
    borderRadius: wp(2),
  },
});

export default SignUpScreen;
