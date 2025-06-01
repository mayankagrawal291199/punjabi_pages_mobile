import React, { useState, useRef, useEffect } from 'react';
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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PunjabiPagesLogo from '../components/PunjabiPagesLogo';
import { COLORS, SIZES, SHADOWS, ANIMATIONS, TYPESIZES } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';

interface SignUpScreenProps {
  onSignUp: () => void;
  onNavigateToLogin: () => void;
}

export const SignUpScreen: React.FC<SignUpScreenProps> = ({ onSignUp, onNavigateToLogin }) => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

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

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const { firstName, lastName, email, phone, password, confirmPassword } = formData;
    
    if (!firstName.trim()) {
      Alert.alert('Validation Error', 'First name is required');
      return false;
    }
    if (!lastName.trim()) {
      Alert.alert('Validation Error', 'Last name is required');
      return false;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return false;
    }
    if (!phone.trim() || phone.length < 10) {
      Alert.alert('Validation Error', 'Please enter a valid phone number');
      return false;
    }
    if (!password || password.length < 6) {
      Alert.alert('Validation Error', 'Password must be at least 6 characters long');
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match');
      return false;
    }
    if (!agreedToTerms) {
      Alert.alert('Terms & Conditions', 'Please agree to the terms and conditions');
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

    // Simulate signup API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Account created successfully!', [
        { text: 'OK', onPress: onSignUp }
      ]);
    }, 2000);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Section */}
          <Animated.View
            style={[
              styles.headerSection,
              {
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { scale: logoScaleAnim },
                ],
              },
            ]}
          >
            <PunjabiPagesLogo size={SIZES.logoMedium} showText={false} />
            <Text style={[styles.welcomeText, { color: theme.colors.textInverse }]}>Join Punjabi Pages</Text>
            <Text style={[styles.subtitleText, { color: theme.colors.textInverse }]}>Create your account to get started</Text>
          </Animated.View>

          {/* Form Section */}
          <Animated.View
            style={[
              styles.formSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: formSlideAnim }],
              },
            ]}
          >
            <View style={[styles.formContainer, { backgroundColor: theme.colors.surface }]}>
              {/* Name Row */}
              <View style={styles.nameRow}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: SIZES.base }]}>
                  <Text style={[styles.inputLabel, { color: theme.colors.text }]}>First Name</Text>
                  <View style={[styles.inputContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
                    <Icon name="person" size={SIZES.iconMedium} color={theme.colors.textSecondary} style={styles.inputIcon} />
                    <TextInput
                      style={[styles.textInput, { color: theme.colors.text }]}
                      placeholder="John"
                      placeholderTextColor={theme.colors.textSecondary}
                      value={formData.firstName}
                      onChangeText={(value) => updateFormData('firstName', value)}
                      autoCapitalize="words"
                    />
                  </View>
                </View>

                <View style={[styles.inputGroup, { flex: 1, marginLeft: SIZES.base }]}>
                  <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Last Name</Text>
                  <View style={[styles.inputContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
                    <Icon name="person" size={SIZES.iconMedium} color={theme.colors.textSecondary} style={styles.inputIcon} />
                    <TextInput
                      style={[styles.textInput, { color: theme.colors.text }]}
                      placeholder="Singh"
                      placeholderTextColor={theme.colors.textSecondary}
                      value={formData.lastName}
                      onChangeText={(value) => updateFormData('lastName', value)}
                      autoCapitalize="words"
                    />
                  </View>
                </View>
              </View>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Email Address</Text>
                <View style={[styles.inputContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
                  <Icon name="email" size={SIZES.iconMedium} color={theme.colors.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.textInput, { color: theme.colors.text }]}
                    placeholder="john.singh@example.com"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={formData.email}
                    onChangeText={(value) => updateFormData('email', value)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              </View>

              {/* Phone Input */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Phone Number</Text>
                <View style={[styles.inputContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
                  <Icon name="phone" size={SIZES.iconMedium} color={theme.colors.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.textInput, { color: theme.colors.text }]}
                    placeholder="+61 4XX XXX XXX"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={formData.phone}
                    onChangeText={(value) => updateFormData('phone', value)}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Password</Text>
                <View style={[styles.inputContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
                  <Icon name="lock" size={SIZES.iconMedium} color={theme.colors.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.textInput, { color: theme.colors.text }]}
                    placeholder="Enter your password"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={formData.password}
                    onChangeText={(value) => updateFormData('password', value)}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Icon
                      name={showPassword ? 'visibility' : 'visibility-off'}
                      size={SIZES.iconMedium}
                      color={theme.colors.textSecondary}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Confirm Password Input */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Confirm Password</Text>
                <View style={[styles.inputContainer, { backgroundColor: theme.colors.backgroundSecondary }]}>
                  <Icon name="lock" size={SIZES.iconMedium} color={theme.colors.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.textInput, { color: theme.colors.text }]}
                    placeholder="Confirm your password"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={formData.confirmPassword}
                    onChangeText={(value) => updateFormData('confirmPassword', value)}
                    secureTextEntry={!showConfirmPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Icon
                      name={showConfirmPassword ? 'visibility' : 'visibility-off'}
                      size={SIZES.iconMedium}
                      color={theme.colors.textSecondary}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Terms and Conditions */}
              <TouchableOpacity
                style={styles.termsContainer}
                onPress={() => setAgreedToTerms(!agreedToTerms)}
              >
                <View style={[
                  styles.checkbox, 
                  { borderColor: theme.colors.primary },
                  agreedToTerms && { backgroundColor: theme.colors.primary }
                ]}>
                  {agreedToTerms && (
                    <Icon name="check" size={SIZES.iconSmall} color={theme.colors.textInverse} />
                  )}
                </View>
                <Text style={[styles.termsText, { color: theme.colors.text }]}>
                  I agree to the{' '}
                  <Text style={[styles.linkText, { color: theme.colors.primary }]}>Terms & Conditions</Text>
                  {' '}and{' '}
                  <Text style={[styles.linkText, { color: theme.colors.primary }]}>Privacy Policy</Text>
                </Text>
              </TouchableOpacity>

              {/* Sign Up Button */}
              <Animated.View style={{ transform: [{ scale: buttonScaleAnim }] }}>
                <TouchableOpacity
                  style={styles.signUpButton}
                  onPress={handleSignUp}
                  disabled={isLoading}
                >
                  <LinearGradient
                    colors={theme.colors.gradientSecondary}
                    style={styles.signUpButtonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    {isLoading ? (
                      <Animated.View style={styles.loadingContainer}>
                        <Animated.View style={[styles.loadingSpinner, { borderColor: theme.colors.textInverse, borderTopColor: 'transparent' }]} />
                        <Text style={[styles.signUpButtonText, { color: theme.colors.textInverse }]}>Creating Account...</Text>
                      </Animated.View>
                    ) : (
                      <>
                        <Icon name="person-add" size={SIZES.iconMedium} color={theme.colors.textInverse} />
                        <Text style={[styles.signUpButtonText, { color: theme.colors.textInverse }]}>Create Account</Text>
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </Animated.View>

          {/* Footer Section */}
          <Animated.View
            style={[
              styles.footerSection,
              {
                opacity: fadeAnim,
              },
            ]}
          >
            <Text style={[styles.loginPromptText, { color: theme.colors.textInverse }]}>
              Already have an account?{' '}
              <Text style={[styles.loginLinkText, { color: theme.colors.secondary }]} onPress={onNavigateToLogin}>
                Sign In
              </Text>
            </Text>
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
    paddingHorizontal: SIZES.large,
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: TYPESIZES.extraLarge * 1.5,
    paddingBottom: SIZES.large,
  },
  welcomeText: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: SIZES.medium,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitleText: {
    fontSize: SIZES.body1,
    textAlign: 'center',
    marginTop: SIZES.base,
    opacity: 0.9,
  },
  formSection: {
    flex: 1,
  },
  formContainer: {
    borderRadius: SIZES.radiusXL,
    padding: TYPESIZES.extraLarge,
    marginHorizontal: SIZES.base,
    ...SHADOWS.heavy,
  },
  nameRow: {
    flexDirection: 'row',
    marginBottom: SIZES.medium,
  },
  inputGroup: {
    marginBottom: SIZES.large,
  },
  inputLabel: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    marginBottom: SIZES.base,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },
  eyeIcon: {
    padding: SIZES.base,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.large,
    paddingHorizontal: SIZES.base,
  },
  checkbox: {
    width: SIZES.iconMedium,
    height: SIZES.iconMedium,
    borderRadius: SIZES.radiusSmall,
    borderWidth: 2,
    marginRight: SIZES.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    // This style is applied dynamically
  },
  termsText: {
    flex: 1,
    fontSize: SIZES.body2,
    lineHeight: 20,
  },
  linkText: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  signUpButton: {
    borderRadius: SIZES.radiusMedium,
    overflow: 'hidden',
    marginBottom: SIZES.medium,
  },
  signUpButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.large,
    minHeight: SIZES.buttonHeight,
  },
  signUpButtonText: {
    fontSize: SIZES.h5,
    fontWeight: 'bold',
    marginLeft: SIZES.base,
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
    marginRight: SIZES.base,
  },
  footerSection: {
    alignItems: 'center',
    paddingVertical: TYPESIZES.extraLarge,
  },
  loginPromptText: {
    fontSize: SIZES.body1,
    textAlign: 'center',
  },
  loginLinkText: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});

export default SignUpScreen; 