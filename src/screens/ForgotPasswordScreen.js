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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PunjabiPagesLogo from '../components/PunjabiPagesLogo';
// Import from centralized AppManager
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

export const ForgotPasswordScreen = ({route, navigation}) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const {theme} = useTheme();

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

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Email Required', 'Please enter your email address');
      return;
    }

    // Use AppManager Utils for email validation
    if (!Utils.validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    try {
      const requestData = {
        email: email,
      };

      console.log('Forgot password request:', requestData);

      const response = await Request.post('auth/forgot-password', requestData);
      console.log('Forgot password response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to send reset link. Please try again.',
        );
        return;
      }

      // Check if request was successful
      if (response && response.message) {
        Alert.alert(
          'Reset Link Sent',
          response.message || 'Password reset instructions sent to your email',
          [
            {
              text: 'OK',
              onPress: () => {
                // Navigate back to login screen
                navigation.goBack();
              },
            },
          ],
        );
      } else {
        // Handle unsuccessful request
        Alert.alert(
          'Error',
          response?.message ||
            'Failed to send reset instructions. Please try again.',
        );
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to send reset instructions. Please try again.',
      );
    } finally {
      setIsLoading(false);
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
        {/* Header */}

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
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.subtitle}>
            Don't worry! Enter your email and we'll send you a reset link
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
            // {backgroundColor: theme.colors.surface},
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
                  style={styles.textInput}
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

            {/* Reset Button */}
            <TouchableOpacity
              style={styles.resetButton}
              onPress={handleResetPassword}
              disabled={isLoading}>
              <LinearGradient
                colors={theme.colors.gradientPrimary}
                style={styles.resetButtonGradient}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}>
                {isLoading ? (
                  <Animated.View style={styles.loadingContainer}>
                    <Animated.View style={styles.loadingSpinner} />
                    <Text style={styles.resetButtonText}>Sending...</Text>
                  </Animated.View>
                ) : (
                  <>
                    <Icon
                      name="email"
                      size={SIZES.iconMedium}
                      color={COLORS.white}
                    />
                    <Text style={styles.resetButtonText}>Send Reset Link</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Back to Login */}
            <TouchableOpacity
              style={styles.backToLoginButton}
              onPress={() => {
                navigation.goBack();
              }}>
              <Icon
                name="arrow-back"
                size={SIZES.iconMedium}
                color={COLORS.primary}
              />
              <Text style={styles.backToLoginText}>Back to Login</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Help Section */}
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
  header: {
    paddingHorizontal: wp(20),
    marginBottom: hp(20),
  },
  backButton: {
    padding: wp(8),
    alignSelf: 'flex-start',
  },
  logoSection: {
    alignItems: 'center',
    paddingHorizontal: wp(20),
    marginBottom: hp(30),
  },
  title: {
    fontSize: sp(28),
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    textAlign: 'center',
    marginTop: hp(20),
    marginBottom: hp(10),
  },
  subtitle: {
    fontSize: sp(16),
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: sp(22),
    paddingHorizontal: wp(20),
  },
  formSection: {
    // flex: 1,
    paddingHorizontal: wp(20),
    borderRadius: wp(20),
    padding: wp(20),
    marginHorizontal: wp(10),
    shadowColor: COLORS.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  card: {
    // backgroundColor: COLORS.white,
    // borderRadius: wp(20),
    // padding: wp(20),
    // ...CommonStyles.shadow,
    borderRadius: wp(20),
    padding: wp(20),
    marginHorizontal: wp(10),
    shadowColor: COLORS.shadowColor,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  inputGroup: {
    marginBottom: hp(25),
  },
  inputLabel: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.black,
    marginBottom: hp(8),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.grayShade4,
    borderRadius: wp(12),
    paddingHorizontal: wp(15),
    height: hp(50),
  },
  inputIcon: {
    marginRight: wp(12),
  },
  textInput: {
    flex: 1,
    fontSize: sp(16),
    color: COLORS.black,
  },
  resetButton: {
    borderRadius: wp(12),
    overflow: 'hidden',
    marginBottom: hp(20),
  },
  resetButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(15),
    paddingHorizontal: wp(20),
    minHeight: hp(50),
  },
  resetButtonText: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.white,
    marginLeft: wp(8),
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingSpinner: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    borderWidth: 2,
    borderColor: COLORS.white,
    borderTopColor: 'transparent',
    marginRight: wp(8),
  },
  backToLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(15),
  },
  backToLoginText: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.medium,
    color: COLORS.primary,
    marginLeft: wp(8),
  },
  helpSection: {
    alignItems: 'center',
    paddingHorizontal: wp(20),
    paddingBottom: hp(30),
  },
  helpText: {
    fontSize: sp(14),
    color: COLORS.whiteShade2,
    textAlign: 'center',
    marginBottom: hp(10),
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(8),
    paddingHorizontal: wp(15),
  },
  helpButtonText: {
    fontSize: sp(14),
    color: COLORS.whiteShade2,
    marginLeft: wp(6),
  },
});

export default ForgotPasswordScreen;
