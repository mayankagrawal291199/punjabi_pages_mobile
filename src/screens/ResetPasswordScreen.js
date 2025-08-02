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
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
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
// API service removed - using mock data for now

// Animation constants
const ANIMATIONS = {
  fast: 200,
  normal: 300,
  slow: 600,
  verySlow: 1000,
};

const SIZES = {
  iconLarge: wp(24),
  iconMedium: wp(20),
  logoMedium: wp(120),
};

export const ResetPasswordScreen = ({route, navigation}) => {
  const {theme} = useTheme();
  const [email, setEmail] = useState(route?.params?.email || '');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    const entranceAnimation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: ANIMATIONS.normal,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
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
    ]);

    entranceAnimation.start();
  }, []);

  const updatePassword = value => {
    setNewPassword(value);
    const strength = validatePasswordStrength(value);
    setPasswordStrength(strength);
  };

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

  const validateForm = () => {
    if (!email.trim()) {
      Alert.alert('Email Required', 'Please enter your email address');
      return false;
    }

    if (!Utils.validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return false;
    }

    if (!otp || otp.length !== 6) {
      Alert.alert(
        'OTP Required',
        'Please enter the 6-digit OTP sent to your email',
      );
      return false;
    }

    if (!newPassword || newPassword.length < 6) {
      Alert.alert(
        'Password Required',
        'Password must be at least 6 characters long',
      );
      return false;
    }

    if (passwordStrength && !passwordStrength.isValid) {
      Alert.alert(
        'Weak Password',
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
      );
      return false;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match');
      return false;
    }

    return true;
  };

  const handleResetPassword = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Mock reset password response - replace with actual API call when needed
      const response = {
        code: 1,
        message: 'Password reset successfully',
      };

      if (response.code === 1) {
        Alert.alert(
          'Success',
          'Password reset successfully! You can now login with your new password.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('LoginScreen'),
            },
          ],
        );
      } else {
        Alert.alert('Error', response.message || 'Failed to reset password');
      }
    } catch (error) {
      console.error('Reset password error:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to reset password. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!email.trim() || !Utils.validateEmail(email)) {
      Alert.alert('Email Required', 'Please enter a valid email address first');
      return;
    }

    try {
      // Mock forgot password response - replace with actual API call when needed
      const response = {
        code: 1,
        message: 'Password reset link sent to your email',
      };

      if (response.code === 1) {
        Alert.alert(
          'OTP Sent',
          'A new OTP has been sent to your email address.',
        );
      } else {
        Alert.alert('Error', response.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to send OTP. Please try again.',
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.gradient}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
        {/* Logo Section */}
        <Animated.View
          style={[
            styles.logoSection,
            {
              opacity: fadeAnim,
              transform: [{scale: scaleAnim}],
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
              marginTop: 100,
            }}
          />
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Enter the OTP sent to your email and create a new password
          </Text>
        </Animated.View>

        {/* Form Section */}
        <Animated.View
          style={[
            styles.formSection,
            {
              opacity: fadeAnim,
              transform: [{translateY: slideAnim}],
              backgroundColor: theme.colors.surface,
            },
          ]}>
          <View style={styles.card}>
            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Email Address
              </Text>
              <View style={styles.inputContainer}>
                <Icon
                  name="email"
                  size={SIZES.iconMedium}
                  color={COLORS.gray}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: theme.colors.text}]}
                  placeholder="Enter your email"
                  placeholderTextColor={COLORS.gray}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* OTP Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                OTP Code
              </Text>
              <View style={styles.inputContainer}>
                <Icon
                  name="lock"
                  size={SIZES.iconMedium}
                  color={COLORS.gray}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: theme.colors.text}]}
                  placeholder="Enter 6-digit OTP"
                  placeholderTextColor={COLORS.gray}
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="numeric"
                  maxLength={6}
                />
              </View>
              <TouchableOpacity
                onPress={handleResendOTP}
                style={styles.resendButton}>
                <Text
                  style={[styles.resendText, {color: theme.colors.primary}]}>
                  Resend OTP
                </Text>
              </TouchableOpacity>
            </View>

            {/* New Password Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                New Password
              </Text>
              <View style={styles.inputContainer}>
                <Icon
                  name="lock"
                  size={SIZES.iconMedium}
                  color={COLORS.gray}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: theme.colors.text}]}
                  placeholder="Enter new password"
                  placeholderTextColor={COLORS.gray}
                  value={newPassword}
                  onChangeText={updatePassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}>
                  <Icon
                    name={showPassword ? 'visibility' : 'visibility-off'}
                    size={SIZES.iconMedium}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>

              {/* Password Strength Indicator */}
              {newPassword && passwordStrength && (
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
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Confirm Password
              </Text>
              <View style={styles.inputContainer}>
                <Icon
                  name="lock"
                  size={SIZES.iconMedium}
                  color={COLORS.gray}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: theme.colors.text}]}
                  placeholder="Confirm new password"
                  placeholderTextColor={COLORS.gray}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Icon
                    name={showConfirmPassword ? 'visibility' : 'visibility-off'}
                    size={SIZES.iconMedium}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Reset Button */}
            <TouchableOpacity
              style={[styles.resetButton, isLoading && styles.disabledButton]}
              onPress={handleResetPassword}
              disabled={isLoading}>
              <LinearGradient
                colors={theme.colors.gradientPrimary}
                style={styles.resetButtonGradient}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}>
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color={COLORS.white} />
                    <Text style={styles.resetButtonText}>Resetting...</Text>
                  </View>
                ) : (
                  <>
                    <Icon
                      name="lock-reset"
                      size={SIZES.iconMedium}
                      color={COLORS.white}
                      style={styles.buttonIcon}
                    />
                    <Text style={styles.resetButtonText}>Reset Password</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Back to Login */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>
              <Icon
                name="arrow-back"
                size={SIZES.iconMedium}
                color={theme.colors.primary}
                style={styles.backIcon}
              />
              <Text style={[styles.backText, {color: theme.colors.primary}]}>
                Back to Login
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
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
  logoSection: {
    alignItems: 'center',
    paddingHorizontal: wp(20),
  },
  title: {
    fontSize: sp(28),
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    textAlign: 'center',
    marginTop: hp(20),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: sp(16),
    color: COLORS.white,
    textAlign: 'center',
    marginTop: hp(10),
    opacity: 0.9,
    paddingHorizontal: wp(20),
  },
  formSection: {
    flex: 1,
    marginTop: hp(30),
    borderTopLeftRadius: wp(30),
    borderTopRightRadius: wp(30),
  },
  card: {
    flex: 1,
    padding: wp(20),
    paddingTop: hp(30),
  },
  inputGroup: {
    marginBottom: hp(20),
  },
  inputLabel: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.semiBold,
    marginBottom: hp(8),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: wp(12),
    paddingHorizontal: wp(15),
    backgroundColor: COLORS.surface,
  },
  inputIcon: {
    marginRight: wp(10),
  },
  textInput: {
    flex: 1,
    fontSize: sp(16),
    paddingVertical: hp(15),
  },
  eyeIcon: {
    padding: wp(5),
  },
  resendButton: {
    alignSelf: 'flex-end',
    marginTop: hp(8),
  },
  resendText: {
    fontSize: sp(14),
    fontWeight: FONTS.weights.semiBold,
  },
  passwordStrengthContainer: {
    marginTop: hp(8),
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
  resetButton: {
    marginTop: hp(20),
    borderRadius: wp(12),
    overflow: 'hidden',
    ...CommonStyles.shadow,
  },
  disabledButton: {
    opacity: 0.7,
  },
  resetButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(16),
    paddingHorizontal: wp(20),
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonIcon: {
    marginRight: wp(10),
  },
  resetButtonText: {
    fontSize: sp(18),
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(20),
    paddingVertical: hp(10),
  },
  backIcon: {
    marginRight: wp(8),
  },
  backText: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.semiBold,
  },
});

export default ResetPasswordScreen;
