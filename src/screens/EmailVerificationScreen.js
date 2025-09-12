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
import Request from '../api/Request';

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

export const EmailVerificationScreen = ({route, navigation}) => {
  const {theme} = useTheme();
  const [email, setEmail] = useState(route?.params?.email || '');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);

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

  // Countdown timer for resend button
  useEffect(() => {
    let interval = null;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else {
      setResendDisabled(false);
    }
    return () => clearInterval(interval);
  }, [countdown]);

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

    return true;
  };

  const handleVerifyEmail = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const requestData = {
        email: email,
        otp: otp,
      };

      console.log('Email verification request:', requestData);

      const response = await Request.post('auth/verify-email', requestData);
      console.log('Email verification response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Email verification failed. Please try again.',
        );
        return;
      }

      // Check if verification was successful
      if (response && response.message) {
        Alert.alert(
          'Success',
          response.message ||
            'Email verified successfully! You can now login to your account.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Navigate to login screen
                navigation.reset({
                  index: 0,
                  routes: [{name: 'LoginScreen'}],
                });
              },
            },
          ],
        );
      } else {
        // Handle unsuccessful verification
        Alert.alert(
          'Error',
          response?.message || 'Failed to verify email. Please try again.',
        );
      }
    } catch (error) {
      console.error('Email verification error:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to verify email. Please try again.',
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
      const requestData = {
        email: email,
      };

      console.log('Resend OTP request:', requestData);

      // TODO: Replace with actual resend OTP endpoint when available
      // const response = await Request.post('auth/resend-otp', requestData);

      // For now, simulate successful response
      const response = {
        message: 'OTP sent successfully to your email',
      };

      console.log('Resend OTP response:', response);

      if (response && response.message) {
        Alert.alert(
          'OTP Sent',
          response.message || 'A new OTP has been sent to your email address.',
        );
        setResendDisabled(true);
        setCountdown(60); // 60 seconds countdown
      } else {
        Alert.alert('Error', response?.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to send OTP. Please try again.',
      );
    }
  };

  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
          <Text style={styles.title}>Verify Your Email</Text>
          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to your email address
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
                  style={[styles.textInput, {color: theme.colors.textColor}]}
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
                Verification Code
              </Text>
              <View style={styles.inputContainer}>
                <Icon
                  name="lock"
                  size={SIZES.iconMedium}
                  color={COLORS.gray}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, {color: theme.colors.textColor}]}
                  placeholder="Enter 6-digit code"
                  placeholderTextColor={COLORS.gray}
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="numeric"
                  maxLength={6}
                />
              </View>
              <TouchableOpacity
                onPress={handleResendOTP}
                style={[
                  styles.resendButton,
                  resendDisabled && styles.disabledButton,
                ]}
                disabled={resendDisabled}>
                <Text
                  style={[
                    styles.resendText,
                    {
                      color: resendDisabled
                        ? COLORS.gray
                        : theme.colors.primary,
                    },
                  ]}>
                  {resendDisabled
                    ? `Resend in ${formatTime(countdown)}`
                    : 'Resend Code'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Verify Button */}
            <TouchableOpacity
              style={[styles.verifyButton, isLoading && styles.disabledButton]}
              onPress={handleVerifyEmail}
              disabled={isLoading}>
              <LinearGradient
                colors={theme.colors.gradientPrimary}
                style={styles.verifyButtonGradient}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}>
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color={COLORS.white} />
                    <Text style={styles.verifyButtonText}>Verifying...</Text>
                  </View>
                ) : (
                  <>
                    <Icon
                      name="verified"
                      size={SIZES.iconMedium}
                      color={COLORS.white}
                      style={styles.buttonIcon}
                    />
                    <Text style={styles.verifyButtonText}>Verify Email</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Back to Login */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate('LoginScreen')}>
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
  resendButton: {
    alignSelf: 'flex-end',
    marginTop: hp(8),
  },
  resendText: {
    fontSize: sp(14),
    fontWeight: FONTS.weights.semiBold,
  },
  verifyButton: {
    marginTop: hp(20),
    borderRadius: wp(12),
    overflow: 'hidden',
    ...CommonStyles.shadow,
  },
  disabledButton: {
    opacity: 0.7,
  },
  verifyButtonGradient: {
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
  verifyButtonText: {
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

export default EmailVerificationScreen;
