import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text, TextPath, Defs } from 'react-native-svg';

interface LogoProps {
  size?: number;
  style?: any;
}

const Logo: React.FC<LogoProps> = ({ size = 100, style }) => {
  return (
    <View style={[styles.container, style]}>
      <Svg width={size} height={size} viewBox="0 0 200 200">
        {/* Outer blue circle */}
        <Circle cx="100" cy="100" r="95" fill="#2E5BBA" stroke="#ffffff" strokeWidth="2"/>
        
        {/* Inner orange circle */}
        <Circle cx="100" cy="100" r="55" fill="#FF6B35" stroke="#ffffff" strokeWidth="2"/>
        
        {/* Punjab map shape with Australian flag pattern */}
        <G transform="translate(100, 100)">
          {/* Punjab outline (simplified) */}
          <Path 
            d="M-25,-20 L-15,-25 L0,-30 L15,-25 L25,-20 L30,-10 L25,0 L20,10 L15,20 L5,25 L-5,25 L-15,20 L-25,10 L-30,0 L-25,-20 Z" 
            fill="#012169" 
            stroke="#ffffff" 
            strokeWidth="1"
          />
          
          {/* Australian flag elements */}
          {/* Union Jack corner */}
          <Rect x="-25" y="-30" width="20" height="15" fill="#012169"/>
          
          {/* Red cross of St. George */}
          <Rect x="-25" y="-25" width="20" height="3" fill="#C8102E"/>
          <Rect x="-17" y="-30" width="3" height="15" fill="#C8102E"/>
          
          {/* White cross of St. Andrew */}
          <Path d="M-25,-30 L-5,-15 M-5,-30 L-25,-15" stroke="#ffffff" strokeWidth="2"/>
          
          {/* Red cross of St. Patrick */}
          <Path d="M-25,-30 L-5,-15 M-5,-30 L-25,-15" stroke="#C8102E" strokeWidth="1"/>
          
          {/* Southern Cross stars */}
          <Circle cx="5" cy="-10" r="2" fill="#ffffff"/>
          <Circle cx="10" cy="0" r="1.5" fill="#ffffff"/>
          <Circle cx="8" cy="8" r="1.5" fill="#ffffff"/>
          <Circle cx="0" cy="12" r="1.5" fill="#ffffff"/>
          <Circle cx="-8" cy="5" r="1" fill="#ffffff"/>
          
          {/* Commonwealth Star */}
          <Circle cx="-15" cy="5" r="2.5" fill="#ffffff"/>
        </G>
        
        {/* Text around the circle */}
        <Defs>
          <Path id="circle-path" d="M 100, 100 m -85, 0 a 85,85 0 1,1 170,0 a 85,85 0 1,1 -170,0"/>
        </Defs>
        
        {/* PUNJABI text (top) */}
        <Text 
          fontFamily="Arial, sans-serif" 
          fontSize="18" 
          fontWeight="bold" 
          fill="#ffffff" 
          textAnchor="middle"
        >
          <TextPath href="#circle-path" startOffset="25%">PUNJABI</TextPath>
        </Text>
        
        {/* PAGES text (bottom) */}
        <Text 
          fontFamily="Arial, sans-serif" 
          fontSize="18" 
          fontWeight="bold" 
          fill="#ffffff" 
          textAnchor="middle"
        >
          <TextPath href="#circle-path" startOffset="75%">PAGES</TextPath>
        </Text>
        
        {/* Small decorative elements */}
        <G transform="translate(40, 100)">
          <Path d="M0,-5 L3,-2 L6,-5 L6,-1 L3,2 L0,-1 Z" fill="#ffffff"/>
          <Path d="M0,1 L3,4 L6,1 L6,5 L3,8 L0,5 Z" fill="#ffffff"/>
        </G>
        
        <G transform="translate(160, 100)">
          <Path d="M0,-5 L3,-2 L6,-5 L6,-1 L3,2 L0,-1 Z" fill="#ffffff"/>
          <Path d="M0,1 L3,4 L6,1 L6,5 L3,8 L0,5 Z" fill="#ffffff"/>
        </G>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Logo; 