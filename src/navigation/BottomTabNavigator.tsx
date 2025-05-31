import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import AddListingScreen from '../screens/AddListingScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import AccountScreen from '../screens/AccountScreen';

const Tab = createBottomTabNavigator();

const CustomTabBarIcon = ({
  name,
  focused,
  isAddButton = false,
}: {
  name: string;
  focused: boolean;
  isAddButton?: boolean;
}) => {
  if (isAddButton) {
    return (
      <View style={styles.addButtonContainer}>
        <LinearGradient
          colors={['#1DD1A1', '#00D4AA']}
          style={styles.addButton}>
          <Icon name={name} size={24} color="#FFFFFF" />
        </LinearGradient>
      </View>
    );
  }

  return (
    <Icon
      name={name}
      size={24}
      color={focused ? '#1DD1A1' : '#9CA3AF'}
    />
  );
};

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#1DD1A1',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabBarIcon name="home" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabBarIcon name="apps" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Add Listing"
        component={AddListingScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabBarIcon name="add" focused={focused} isAddButton />
          ),
          tabBarLabel: 'Add Listing',
        }}
      />
      <Tab.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabBarIcon name="favorite" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <CustomTabBarIcon name="person" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  tabBarItem: {
    paddingVertical: 5,
  },
  addButtonContainer: {
    position: 'absolute',
    top: -15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default BottomTabNavigator; 