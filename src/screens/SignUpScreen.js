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

export const SignUpScreen = ({onSignUp, onNavigateToLogin}) => {
  const {theme} = useTheme();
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

  const updateFormData = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const validateForm = () => {
    const {firstName, lastName, email, phone, password, confirmPassword} =
      formData;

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
      Alert.alert(
        'Validation Error',
        'Password must be at least 6 characters long',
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

    // Simulate signup API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Account created successfully!', [
        {text: 'OK', onPress: onSignUp},
      ]);
    }, 2000);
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
              Join Punjabi Pages
            </Text>
            <Text
              style={[styles.subtitleText, {color: theme.colors.textInverse}]}>
              Create your account to get started
            </Text>
          </Animated.View>

          {/* Form Section with basic structure - full implementation would continue here */}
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
              {/* Form inputs would go here - simplified for conversion example */}
              <Text style={{color: theme.colors.text}}>
                Sign up form will be implemented here
              </Text>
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
});

export default SignUpScreen;
