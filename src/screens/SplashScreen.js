import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PunjabiPagesLogo from '../components/PunjabiPagesLogo';
import {SIZES, ANIMATIONS, TYPESIZES} from '../constants/theme';
import {useTheme} from '../contexts/ThemeContext';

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
      onFinish();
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
          <PunjabiPagesLogo size={SIZES.logoLarge} showText={false} />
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
          <Text style={[styles.appName, {color: theme.colors.textInverse}]}>
            PUNJABI PAGES
          </Text>
          <View
            style={[
              styles.titleUnderline,
              {backgroundColor: theme.colors.secondary},
            ]}
          />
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
          <Text style={[styles.tagline, {color: theme.colors.textInverse}]}>
            Your Premier Business Directory
          </Text>
          <Text style={[styles.subtitle, {color: theme.colors.textInverse}]}>
            Connecting the Punjabi Community in Australia
          </Text>
        </Animated.View>

        {/* Loading dots */}
        <Animated.View style={[styles.loadingContainer, {opacity: fadeAnim}]}>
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

        {/* Version info */}
        <Animated.View
          style={[
            styles.versionContainer,
            {
              opacity: fadeAnim,
              transform: [{translateY: slideUpAnim}],
            },
          ]}>
          <Text style={[styles.versionText, {color: theme.colors.textInverse}]}>
            Version 1.0.0
          </Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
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
    alignItems: 'center',
    opacity: 0.1,
  },
  patternDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    margin: 20,
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.large,
  },
  titleContainer: {
    alignItems: 'center',
    marginTop: SIZES.extraLarge,
    marginBottom: SIZES.medium,
  },
  appName: {
    fontSize: TYPESIZES.giant,
    fontWeight: 'bold',
    letterSpacing: 3,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 4,
  },
  titleUnderline: {
    height: 4,
    width: 80,
    borderRadius: 2,
    marginTop: SIZES.small,
  },
  subtitleContainer: {
    alignItems: 'center',
    paddingHorizontal: SIZES.extraLarge,
    marginBottom: SIZES.extraLarge,
  },
  tagline: {
    fontSize: TYPESIZES.large,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: SIZES.xs,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: TYPESIZES.body1,
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 22,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SIZES.extraLarge,
    marginBottom: SIZES.large,
  },
  loadingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 6,
  },
  versionContainer: {
    position: 'absolute',
    bottom: SIZES.extraLarge,
    alignSelf: 'center',
  },
  versionText: {
    fontSize: TYPESIZES.small,
    opacity: 0.7,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
});

export default SplashScreen;
