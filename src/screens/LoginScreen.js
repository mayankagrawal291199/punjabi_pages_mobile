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
import SecureStorage, {STORAGE_KEYS} from '../utils/storage';
import {storeAuthData} from '../utils/authUtils';
// API Request removed - using mock data for now
// API service removed - using mock data for now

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

export const LoginScreen = ({route, navigation}) => {
  const {theme} = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    // Validate using AppManager Utils
    if (!Utils.validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    if (!password) {
      Alert.alert('Error', 'Please enter your password');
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

    try {
      let params = {
        email: email,
        password: password,
      };

      const response = await Request.post('auth/login', params);
      console.log('responseresponse', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Login failed. Please try again.',
        );
        return;
      }

      // Check if login was successful
      if (
        response &&
        response.message === 'Login successful' &&
        response.token
      ) {
        // Store authentication token and user data securely
        await storeAuthData(response.token, response.user);

        // Show success message
        Alert.alert('Success', 'Login successful! Welcome back.', [
          {
            text: 'OK',
            onPress: () => {
              // Navigate to main app
              navigation.replace('MainApp');
            },
          },
        ]);
      } else {
        // Handle unsuccessful login
        Alert.alert(
          'Error',
          response?.message || 'Login failed. Please try again.',
        );
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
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
            <Image
              source={IMAGES.appLogo}
              resizeMode="contain"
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
              Welcomes Back!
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
                onPress={() => {
                  navigation.navigate('ForgotPasswordScreen');
                }}>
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
                    colors={theme.colors.gradientPrimary}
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
              {/* <View style={styles.dividerContainer}>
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
              </View> */}

              {/* Social Login Buttons */}
              {/* <View style={styles.socialButtonsContainer}>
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
              </View> */}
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
                style={[styles.signupLinkText, {color: theme.colors.primary}]}
                onPress={() => {
                  navigation.navigate('SignUpScreen');
                }}>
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
  },
  eyeIcon: {
    padding: wp(8),
  },
  forgotPasswordButton: {
    alignItems: 'flex-end',
    marginBottom: hp(20),
  },
  forgotPasswordText: {
    fontSize: sp(14),
    fontWeight: FONTS.weights.semiBold,
  },
  loginButton: {
    borderRadius: wp(12),
    overflow: 'hidden',
    marginBottom: hp(20),
  },
  loginButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(15),
    paddingHorizontal: wp(20),
    minHeight: hp(50),
  },
  loginButtonText: {
    fontSize: sp(18),
    fontWeight: FONTS.weights.bold,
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
    borderTopColor: 'transparent',
    marginRight: wp(8),
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp(20),
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: sp(14),
    marginHorizontal: wp(12),
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: wp(12),
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(12),
    paddingVertical: hp(12),
    paddingHorizontal: wp(12),
    shadowColor: COLORS.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  socialButtonText: {
    fontSize: sp(14),
    fontWeight: FONTS.weights.semiBold,
    marginLeft: wp(8),
  },
  footerSection: {
    alignItems: 'center',
    paddingVertical: hp(30),
  },
  signupPromptText: {
    fontSize: sp(16),
    textAlign: 'center',
  },
  signupLinkText: {
    fontWeight: FONTS.weights.bold,
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
