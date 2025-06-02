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
import {useTheme} from '../contexts/ThemeContext';

export const LoginScreen = ({
  onLogin,
  onNavigateToSignup,
  onNavigateToForgotPassword,
}) => {
  const {theme} = useTheme();
  const [email, setEmail] = useState('tt');
  const [password, setPassword] = useState('tt');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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

    // Pulse animation for logo
    const logoLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(logoScaleAnim, {
          toValue: 1.05,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(logoScaleAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    setTimeout(() => logoLoop.start(), 1000);

    return () => logoLoop.stop();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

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

    // Simulate login API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  const handleSocialLogin = provider => {
    Alert.alert('Social Login', `${provider} login will be implemented`);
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
            <PunjabiPagesLogo size={SIZES.logoMedium} showText={false} />
            <Text
              style={[styles.welcomeText, {color: theme.colors.textInverse}]}>
              Welcome Back!
            </Text>
            <Text
              style={[styles.subtitleText, {color: theme.colors.textInverse}]}>
              Sign in to continue to Punjabi Pages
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
              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  Email Address
                </Text>
                <View
                  style={[
                    styles.inputContainer,
                    {backgroundColor: theme.colors.backgroundSecondary},
                  ]}>
                  <Icon
                    name="email"
                    size={SIZES.iconMedium}
                    color={theme.colors.textSecondary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={[styles.textInput, {color: theme.colors.text}]}
                    placeholder="Enter your email"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  Password
                </Text>
                <View
                  style={[
                    styles.inputContainer,
                    {backgroundColor: theme.colors.backgroundSecondary},
                  ]}>
                  <Icon
                    name="lock"
                    size={SIZES.iconMedium}
                    color={theme.colors.textSecondary}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={[styles.textInput, {color: theme.colors.text}]}
                    placeholder="Enter your password"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}>
                    <Icon
                      name={showPassword ? 'visibility' : 'visibility-off'}
                      size={SIZES.iconMedium}
                      color={theme.colors.textSecondary}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Forgot Password */}
              <TouchableOpacity
                style={styles.forgotPasswordButton}
                onPress={onNavigateToForgotPassword}>
                <Text
                  style={[
                    styles.forgotPasswordText,
                    {color: theme.colors.primary},
                  ]}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>

              {/* Login Button */}
              <Animated.View
                style={[
                  styles.loginButton,
                  {
                    transform: [{scale: buttonScaleAnim}],
                  },
                ]}>
                <TouchableOpacity
                  onPress={handleLogin}
                  disabled={isLoading}
                  activeOpacity={0.8}>
                  <LinearGradient
                    colors={theme.colors.gradientSecondary}
                    style={styles.loginButtonGradient}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}>
                    {isLoading ? (
                      <View style={styles.loadingContainer}>
                        <Animated.View
                          style={[
                            styles.loadingSpinner,
                            {borderColor: theme.colors.textInverse},
                          ]}
                        />
                        <Text
                          style={[
                            styles.loginButtonText,
                            {color: theme.colors.textInverse},
                          ]}>
                          Signing In...
                        </Text>
                      </View>
                    ) : (
                      <>
                        <Icon
                          name="login"
                          size={SIZES.iconMedium}
                          color={theme.colors.textInverse}
                        />
                        <Text
                          style={[
                            styles.loginButtonText,
                            {color: theme.colors.textInverse},
                          ]}>
                          Sign In
                        </Text>
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>

              {/* Divider */}
              <View style={styles.dividerContainer}>
                <View
                  style={[
                    styles.dividerLine,
                    {backgroundColor: theme.colors.border},
                  ]}
                />
                <Text
                  style={[
                    styles.dividerText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  OR
                </Text>
                <View
                  style={[
                    styles.dividerLine,
                    {backgroundColor: theme.colors.border},
                  ]}
                />
              </View>

              {/* Social Login Buttons */}
              <View style={styles.socialButtonsContainer}>
                <TouchableOpacity
                  style={[
                    styles.socialButton,
                    {backgroundColor: theme.colors.backgroundSecondary},
                  ]}
                  onPress={() => handleSocialLogin('Google')}>
                  <Icon
                    name="account-circle"
                    size={SIZES.iconLarge}
                    color={theme.colors.error}
                  />
                  <Text
                    style={[
                      styles.socialButtonText,
                      {color: theme.colors.text},
                    ]}>
                    Google
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.socialButton,
                    {backgroundColor: theme.colors.backgroundSecondary},
                  ]}
                  onPress={() => handleSocialLogin('Facebook')}>
                  <Icon
                    name="facebook"
                    size={SIZES.iconLarge}
                    color={theme.colors.info}
                  />
                  <Text
                    style={[
                      styles.socialButtonText,
                      {color: theme.colors.text},
                    ]}>
                    Facebook
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>

          {/* Footer Section */}
          <Animated.View
            style={[
              styles.footerSection,
              {
                opacity: fadeAnim,
              },
            ]}>
            <Text
              style={[
                styles.signupPromptText,
                {color: theme.colors.textInverse},
              ]}>
              Don't have an account?{' '}
              <Text
                style={[styles.signupLinkText, {color: theme.colors.secondary}]}
                onPress={onNavigateToSignup}>
                Sign Up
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
    paddingTop: TYPESIZES.extraLarge * 2,
    paddingBottom: TYPESIZES.extraLarge,
  },
  welcomeText: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: SIZES.medium,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 1},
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
  forgotPasswordButton: {
    alignItems: 'flex-end',
    marginBottom: SIZES.large,
  },
  forgotPasswordText: {
    fontSize: SIZES.body2,
    fontWeight: '600',
  },
  loginButton: {
    borderRadius: SIZES.radiusMedium,
    overflow: 'hidden',
    marginBottom: SIZES.large,
  },
  loginButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.large,
    minHeight: SIZES.buttonHeight,
  },
  loginButtonText: {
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
    borderTopColor: 'transparent',
    marginRight: SIZES.base,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SIZES.large,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: SIZES.body2,
    marginHorizontal: SIZES.medium,
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SIZES.medium,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: SIZES.radiusMedium,
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.medium,
    ...SHADOWS.light,
  },
  socialButtonText: {
    fontSize: SIZES.body2,
    fontWeight: '600',
    marginLeft: SIZES.base,
  },
  footerSection: {
    alignItems: 'center',
    paddingVertical: TYPESIZES.extraLarge,
  },
  signupPromptText: {
    fontSize: SIZES.body1,
    textAlign: 'center',
  },
  signupLinkText: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
