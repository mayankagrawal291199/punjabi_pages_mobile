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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PunjabiPagesLogo from '../components/PunjabiPagesLogo';
import {
  COLORS,
  SIZES,
  SHADOWS,
  ANIMATIONS,
  TYPESIZES,
} from '../constants/theme';

export const ForgotPasswordScreen = ({onBack}) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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

  const validateEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Email Required', 'Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        'Reset Link Sent',
        'If an account with this email exists, you will receive a password reset link shortly.',
        [{text: 'OK', onPress: onBack}],
      );
    }, 2000);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <LinearGradient
        colors={COLORS.gradientPrimary}
        style={styles.gradient}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Icon
              name="arrow-back"
              size={SIZES.iconLarge}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>

        {/* Logo Section */}
        <Animated.View
          style={[
            styles.logoSection,
            {
              opacity: fadeAnim,
              transform: [{scale: scaleAnim}],
            },
          ]}>
          <PunjabiPagesLogo size={120} showText={false} />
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
            },
          ]}>
          <View style={styles.card}>
            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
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
                colors={COLORS.gradientSecondary}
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
            <TouchableOpacity style={styles.backToLoginButton} onPress={onBack}>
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
        <Animated.View
          style={[
            styles.helpSection,
            {
              opacity: fadeAnim,
            },
          ]}>
          <View style={styles.helpCard}>
            <Icon
              name="help-outline"
              size={SIZES.iconMedium}
              color={COLORS.info}
            />
            <Text style={styles.helpText}>
              Need help? Contact our support team at support@punjabipages.com.au
            </Text>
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
  header: {
    paddingTop: SIZES.statusBarHeight,
    paddingHorizontal: SIZES.large,
    paddingBottom: SIZES.medium,
  },
  backButton: {
    width: SIZES.buttonHeight,
    height: SIZES.buttonHeight,
    borderRadius: SIZES.buttonHeight / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSection: {
    alignItems: 'center',
    paddingHorizontal: TYPESIZES.extraLarge,
    paddingVertical: TYPESIZES.extraLarge,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginTop: SIZES.large,
    marginBottom: SIZES.medium,
  },
  subtitle: {
    fontSize: SIZES.body1,
    color: COLORS.white,
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 24,
  },
  formSection: {
    flex: 1,
    paddingHorizontal: SIZES.large,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusXL,
    padding: TYPESIZES.extraLarge,
    ...SHADOWS.heavy,
  },
  inputGroup: {
    marginBottom: SIZES.large,
  },
  inputLabel: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.base,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderRadius: SIZES.radiusMedium,
    paddingHorizontal: SIZES.medium,
    height: SIZES.inputHeight,
  },
  inputIcon: {
    marginRight: SIZES.medium,
  },
  textInput: {
    flex: 1,
    fontSize: SIZES.body1,
    color: COLORS.text,
  },
  resetButton: {
    borderRadius: SIZES.radiusMedium,
    overflow: 'hidden',
    marginBottom: SIZES.large,
  },
  resetButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    gap: SIZES.base,
    height: SIZES.buttonHeight,
  },
  resetButtonText: {
    fontSize: SIZES.h5,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingSpinner: {
    width: SIZES.iconMedium,
    height: SIZES.iconMedium,
    borderRadius: SIZES.iconMedium / 2,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderTopColor: 'transparent',
    marginRight: SIZES.base,
  },
  backToLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    gap: SIZES.base,
  },
  backToLoginText: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    color: COLORS.primary,
  },
  helpSection: {
    paddingHorizontal: SIZES.large,
    paddingBottom: TYPESIZES.extraLarge,
  },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: SIZES.radiusMedium,
    padding: SIZES.medium,
    gap: SIZES.medium,
  },
  helpText: {
    flex: 1,
    fontSize: SIZES.body2,
    color: COLORS.white,
    opacity: 0.9,
    lineHeight: 20,
  },
});

export default ForgotPasswordScreen;
