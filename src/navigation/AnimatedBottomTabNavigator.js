import React, {useRef, useEffect} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  View,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';

// Import screens
import EnhancedHomeScreen from '../screens/EnhancedHomeScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import AddListingScreen from '../screens/AddListingScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import AccountScreen from '../screens/AccountScreen';

const Tab = createBottomTabNavigator();
const {width} = Dimensions.get('window');

const AnimatedTabIcon = ({name, focused, isAddButton = false, onPress}) => {
  const {theme} = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (focused) {
      // Scale and bounce animation when focused
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          useNativeDriver: true,
          tension: 150,
          friction: 8,
        }),
        Animated.spring(bounceAnim, {
          toValue: -8,
          useNativeDriver: true,
          tension: 150,
          friction: 8,
        }),
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset animations when not focused
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 150,
          friction: 8,
        }),
        Animated.spring(bounceAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 150,
          friction: 8,
        }),
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [focused]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  if (isAddButton) {
    return (
      <TouchableOpacity
        style={styles.addButtonContainer}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Animated.View
          style={[
            styles.addButtonWrapper,
            {
              transform: [
                {scale: scaleAnim},
                {translateY: bounceAnim},
                {rotate},
              ],
            },
          ]}>
          {/* <LinearGradient
            colors={['#FF7043', '#1867B2']}
            style={styles.addButton}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}> */}
          <View
            style={[
              styles.addButton,
              {
                backgroundColor: `${'#1867B2'}`,
                bottom: 20,
                // backgroundColor: focused ? `${'#1867B2'}` : 'transparent',
              },
            ]}>
            <Icon name={name} size={28} color={ focused ?theme.colors.primary:theme.colors.textInverse} />

            {/* 3D effect layers */}
            {/* <View
              style={[
                styles.addButtonShadow,
                {backgroundColor: theme.colors.primaryDark},
              ]}
            /> */}
            {/* <View
              style={[
                styles.addButtonHighlight,
                {backgroundColor: theme.colors.primaryLight},
              ]}
            /> */}
          </View>
          {/* </LinearGradient> */}
        </Animated.View>
      </TouchableOpacity>
    );
  }

  return (
    <Animated.View
      style={[
        styles.iconContainer,
        {
          transform: [{scale: scaleAnim}, {translateY: bounceAnim}],
        },
      ]}>
      <View
        style={[
          styles.iconWrapper,
          {
            backgroundColor: focused ? `${'#1867B2'}` : 'transparent',
          },
        ]}>
        {/* ['#1867B2', '#1867B2'] */}
        <Icon
          name={name}
          size={24}
          color={focused ? theme.colors.primary : theme.colors.textTertiary}
        />

        {/* Focused indicator */}
        {focused && (
          <Animated.View
            style={[
              styles.focusIndicator,
              {backgroundColor: theme.colors.primary},
            ]}
          />
        )}
      </View>
    </Animated.View>
  );
};

const CustomTabBar = ({state, descriptors, navigation}) => {
  const {theme} = useTheme();

  return (
    <View
      style={[styles.tabBarContainer, {backgroundColor: theme.colors.surface}]}>
      {/* Background blur effect */}
      <View
        style={[styles.tabBarBlur, {backgroundColor: theme.colors.surface}]}
      />

      {/* Tab bar content */}
      <View style={styles.tabBarContent}>
        {state.routes.map((route, index) => {
          const {options} = descriptors[route.key];
          const isFocused = state.index === index;
          const isAddButton = route.name === 'Add Listing';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const getIconName = routeName => {
            switch (routeName) {
              case 'Home':
                return 'home';
              case 'Categories':
                return 'apps';
              case 'Add Listing':
                return 'add';
              case 'Favourites':
                return 'favorite';
              case 'Account':
                return 'person';
              default:
                return 'help';
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? {selected: true} : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.tabItem}
              activeOpacity={0.8}>
              <AnimatedTabIcon
                name={getIconName(route.name)}
                focused={isFocused}
                isAddButton={isAddButton}
                onPress={onPress}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Bottom safe area */}
      <View
        style={[styles.bottomSafeArea, {backgroundColor: theme.colors.surface}]}
      />
    </View>
  );
};

const AnimatedBottomTabNavigator = () => {
  const {theme} = useTheme();

  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen
        name="Home"
        component={EnhancedHomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarLabel: 'Categories',
        }}
      />
      <Tab.Screen
        name="Add Listing"
        component={AddListingScreen}
        options={{
          tabBarLabel: 'Add',
        }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          tabBarLabel: 'Favourites',
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarLabel: 'Account',
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  tabBarBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.95,
  },
  tabBarContent: {
    flexDirection: 'row',
    height: 70,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  focusIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 24,
    height: 3,
    borderRadius: 2,
  },
  addButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20,
  },
  addButtonWrapper: {
    position: 'relative',
  },
  addButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  addButtonShadow: {
    position: 'absolute',
    bottom: -2,
    left: 2,
    right: -2,
    height: 64,
    borderRadius: 32,
    zIndex: -1,
    opacity: 0.3,
  },
  addButtonHighlight: {
    position: 'absolute',
    top: -1,
    left: -1,
    right: 1,
    height: 32,
    borderRadius: 32,
    zIndex: -1,
    opacity: 0.2,
  },
  bottomSafeArea: {
    height: Platform.OS === 'ios' ? 34 : 0,
  },
});

export default AnimatedBottomTabNavigator;
