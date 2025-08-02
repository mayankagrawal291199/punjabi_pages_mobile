import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Easing,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PunjabiPagesLogo from '../components/PunjabiPagesLogo';
// Import from centralized AppManager
import {
  COLORS,
  FONTS,
  Navigation,
  CommonStyles,
  wp,
  hp,
  sp,
  IMAGES,
} from '../utils/AppManager';
import {useTheme} from '../contexts/ThemeContext';
import {isUserLoggedIn} from '../utils/authUtils';

// Animation constants
const ANIMATIONS = {
  fast: 200,
  normal: 300,
  slow: 600,
  verySlow: 1000,
};

const SIZES = {
  logoLarge: wp(120),
};

export const SplashScreen = ({onFinish}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const slideDownAnim = useRef(new Animated.Value(-30)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const dotOpacity1 = useRef(new Animated.Value(0.3)).current;
  const dotOpacity2 = useRef(new Animated.Value(0.3)).current;
  const dotOpacity3 = useRef(new Animated.Value(0.3)).current;

  // Check authentication status when component mounts
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const isLoggedIn = await isUserLoggedIn();
        // Store the auth status for use in the animation completion
        SplashScreen.authStatus = isLoggedIn;
      } catch (error) {
        console.error('Error checking auth status:', error);
        SplashScreen.authStatus = false;
      }
    };
    
    checkAuthStatus();
  }, []);

  useEffect(() => {
    const splashSequence = Animated.sequence([
      // Phase 1: Logo entrance with rotation and scale
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: ANIMATIONS.verySlow,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: ANIMATIONS.verySlow,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),

      // Phase 2: Title slides down
      Animated.timing(slideDownAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),

      // Phase 3: Subtitle slides up
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),

      // Phase 4: Pulse effect
      Animated.timing(pulseAnim, {
        toValue: 1.1,
        duration: ANIMATIONS.normal,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: ANIMATIONS.normal,
        useNativeDriver: true,
      }),

      // Phase 5: Hold for a moment
      Animated.delay(800),

      // Phase 6: Fade out
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        useNativeDriver: true,
      }),
    ]);

    // Animated loading dots
    const dotAnimation = () => {
      const sequence = Animated.sequence([
        Animated.timing(dotOpacity1, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(dotOpacity2, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(dotOpacity3, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(dotOpacity1, {
          toValue: 0.3,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(dotOpacity2, {
          toValue: 0.3,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(dotOpacity3, {
          toValue: 0.3,
          duration: 300,
          useNativeDriver: true,
        }),
      ]);
      Animated.loop(sequence, {iterations: -1}).start();
    };

    splashSequence.start(() => {
      // Determine navigation target based on authentication status
      const targetScreen = SplashScreen.authStatus ? 'MainApp' : 'LoginScreen';
      onFinish(targetScreen);
    });

    // Start dot animation after a delay
    const dotTimer = setTimeout(dotAnimation, 1500);

    return () => {
      clearTimeout(dotTimer);
    };
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.primary}
      />
      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.gradient}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
        {/* Background pattern */}
        <View style={styles.backgroundPattern}>
          {[...Array(20)].map((_, index) => (
            <Animated.View
              key={index}
              style={[
                styles.patternDot,
                {backgroundColor: theme.colors.textInverse},
                {
                  opacity: fadeAnim,
                  transform: [
                    {
                      scale: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, Math.random() * 0.5 + 0.3],
                      }),
                    },
                  ],
                },
              ]}
            />
          ))}
        </View>

        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [
                {scale: Animated.multiply(scaleAnim, pulseAnim)},
                {rotate},
              ],
            },
          ]}>
          {/* Main Logo */}
          <Image
            source={IMAGES.appLogo}
            style={{
              height: hp(100),
              width: hp(100),
              backgroundColor: COLORS.white,
              borderRadius: 200,
              padding: 10,
            }}
          />
          {/* <PunjabiPagesLogo size={SIZES.logoLarge} showText={false} /> */}
        </Animated.View>

        {/* App Title */}
        <Animated.View
          style={[
            styles.titleContainer,
            {
              transform: [{translateY: slideDownAnim}],
              opacity: fadeAnim,
            },
          ]}>
          <Text style={[styles.mainTitle, {color: theme.colors.textInverse}]}>
            Punjabi Pages
          </Text>
        </Animated.View>

        {/* Subtitle */}
        <Animated.View
          style={[
            styles.subtitleContainer,
            {
              transform: [{translateY: slideUpAnim}],
              opacity: fadeAnim,
            },
          ]}>
          <Text style={[styles.subtitle, {color: theme.colors.textInverse}]}>
            Connecting Communities
          </Text>
        </Animated.View>

        {/* Loading dots */}
        <Animated.View
          style={[
            styles.loadingContainer,
            {
              opacity: fadeAnim,
            },
          ]}>
          <Animated.View
            style={[
              styles.loadingDot,
              {backgroundColor: theme.colors.textInverse, opacity: dotOpacity1},
            ]}
          />
          <Animated.View
            style={[
              styles.loadingDot,
              {backgroundColor: theme.colors.textInverse, opacity: dotOpacity2},
            ]}
          />
          <Animated.View
            style={[
              styles.loadingDot,
              {backgroundColor: theme.colors.textInverse, opacity: dotOpacity3},
            ]}
          />
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'space-around',
    opacity: 0.1,
  },
  patternDot: {
    width: wp(4),
    height: wp(4),
    borderRadius: wp(2),
    margin: wp(8),
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    bottom: hp(40),
  },
  mainTitle: {
    fontSize: sp(32),
    fontWeight: FONTS.weights.bold,
    textAlign: 'center',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 4,
  },
  subtitleContainer: {
    alignItems: 'center',
    bottom: hp(30),
  },
  subtitle: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.medium,
    textAlign: 'center',
    opacity: 0.9,
    letterSpacing: 1,
  },
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: hp(120),
    alignSelf: 'center',
  },
  loadingDot: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    marginHorizontal: wp(4),
  },
});

export default SplashScreen;
