import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';
import LinearGradient from 'react-native-linear-gradient';

interface PunjabiPagesLogoProps {
  size?: number;
  showText?: boolean;
}

const COLORS = {
  primary: '#2E5C99',
  secondary: '#FF6B35',
  white: '#FFFFFF',
};

export const PunjabiPagesLogo: React.FC<PunjabiPagesLogoProps> = ({ 
  size = 80, 
  showText = true 
}) => {
  return (
    <View style={[styles.container, { width: size + 40, height: size + (showText ? 30 : 0) }]}>
      {/* Circular Logo with Gradient Background */}
      <View style={[styles.logoCircle, { width: size, height: size, borderRadius: size / 2 }]}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          style={[styles.gradientCircle, { width: size, height: size, borderRadius: size / 2 }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Svg width={size * 0.6} height={size * 0.6} viewBox="0 0 100 100">
            {/* Australia Map Silhouette */}
            <G fill={COLORS.white}>
              <Path d="M85,30 C88,25 90,20 85,15 C80,12 70,10 60,12 C50,8 40,8 30,10 C20,12 15,18 10,25 C8,30 8,35 12,40 C15,45 20,50 25,55 C30,60 35,65 40,68 C45,70 50,70 55,68 C60,65 65,60 70,55 C75,50 80,45 83,40 C85,35 85,30 85,30 Z" />
              {/* Punjab region highlighted */}
              <Path d="M35,25 C40,22 45,22 48,25 C50,28 48,32 45,34 C42,36 38,36 35,34 C32,32 32,28 35,25 Z" fill={COLORS.secondary} />
              {/* Book symbols on sides */}
              <Path d="M20,40 L25,38 L25,45 L20,47 Z" />
              <Path d="M75,40 L80,38 L80,45 L75,47 Z" />
            </G>
          </Svg>
        </LinearGradient>
      </View>
      
      {showText && (
        <View style={styles.textContainer}>
          <Text style={[styles.logoText, { fontSize: size * 0.15 }]}>PUNJABI</Text>
          <Text style={[styles.logoSubText, { fontSize: size * 0.1 }]}>PAGES</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  gradientCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  logoText: {
    fontWeight: 'bold',
    color: COLORS.primary,
    letterSpacing: 2,
  },
  logoSubText: {
    fontWeight: '600',
    color: COLORS.secondary,
    letterSpacing: 3,
    marginTop: -2,
  },
});

export default PunjabiPagesLogo; 