import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Platform, SafeAreaView, StatusBar, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

// Import centralized AppManager
import {COLORS, Navigation, hp} from '../utils/AppManager';

// Auth Screens - Updated paths
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import SignUpScreen from '../screens/SignUpScreen'; // Fixed path
// import Onboarding from '../screens/Onboarding'; // Commented out - doesn't exist
import PersonalDetailsScreen from '../screens/PersonalDetailsScreen';

// Main App Screens - Only import existing screens
// import Home from '../screens/Home'; // Commented out - doesn't exist
// import BookingScreen from '../screens/BookingScreen'; // Commented out - doesn't exist
// import ChatScreen from '../screens/ChatScreen'; // Commented out - doesn't exist
// import Profile from '../screens/Profile'; // Commented out - doesn't exist
import HelpScreen from '../screens/HelpScreen'; // Changed from Help to HelpScreen
// import MyBookingsScreen from '../screens/MyBooking'; // Commented out - doesn't exist

// Import from existing App.js screens
import BusinessDetailScreen from '../screens/BusinessDetailScreen';
import CategoryDetailScreen from '../screens/CategoryDetailScreen';
import MyListingsScreen from '../screens/MyListingsScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import EditListingScreen from '../screens/EditListingScreen';
import ListingAnalyticsScreen from '../screens/ListingAnalyticsScreen';
import MyReviewsScreen from '../screens/MyReviewsScreen';
import BusinessListingScreen from '../screens/BusinessListingScreen';
import AnimatedBottomTabNavigator from './AnimatedBottomTabNavigator'; // Added back - exists

// Import new screens from App.js
import ListMyBusinessScreen from '../screens/ListMyBusinessScreen';
import MyLocationScreen from '../screens/MyLocationScreen';
import MySubscriptionsScreen from '../screens/MySubscriptionsScreen';
import MyLeadsScreen from '../screens/MyLeadsScreen';
import SupportScreen from '../screens/SupportScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import TermsConditionsScreen from '../screens/TermsConditionsScreen';

// Additional existing screens
import AddListingScreen from '../screens/AddListingScreen';
import AllListingsScreen from '../screens/AllListingsScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import AccountScreen from '../screens/AccountScreen';
import EmailVerificationScreen from '../screens/EmailVerificationScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';

// Location and Cuisine Selection - Commented out (don't exist)
// import SelectLocation from '../screens/SelectLocation';
// import SelectCuisine from '../screens/SelectCuisine';

// Chef Related Screens - Commented out (don't exist)
// import ChefAvailability from '../screens/ChefAvailability';
// import ChefChat from '../screens/ChefChat';

// Booking Flow Screens - Commented out (don't exist)
// import SelectCuisineScreen from '../screens/booking/SelectCuisineScreen';
// import SelectLocationScreen from '../screens/booking/SelectLocationScreen';
// import SelectDateScreen from '../screens/booking/SelectDateScreen';
// import ChefListScreen from '../screens/booking/ChefListScreen';
// import ChefDetailScreen from '../screens/booking/ChefDetailScreen';
// import AddAddressScreen from '../screens/booking/AddAddressScreen';
// import VideoPlayerScreen from '../screens/booking/VideoPlayerScreen';
// import ReviewBookingScreen from '../screens/booking/ReviewBookingScreen';
// import OrderBookingScreen from '../screens/booking/OrderBookingScreen';
// import BookingDetailScreen from '../screens/BookingDetailScreen';
// import BookingDate from '../screens/BookDate';

// Dietary and Food Preferences - Commented out (don't exist)
// import DietaryPlanScreen from '../screens/DietaryPlanScreen';
// import FoodType from '../screens/FoodType';

// Partner/Chef App Screens - Commented out (don't exist)
// import PartnerSignUpScreen from '../screens/PartnerSignUpScreen';
// import PartnerProfileDetailsScreen from '../screens/PartnerProfileDetailsScreen';
// import PartnerLoginScreen from '../screens/PartnerLoginScreen';
// import PartnerSetPasswordScreen from '../screens/PartnerSetPasswordScreen';
// import PartnerHomeScreen from '../screens/PartnerHomeScreen';
// import PartnerBookingsScreen from '../screens/PartnerBookingsScreen';
// import PartnerBookingDetailScreen from '../screens/PartnerBookingDetailScreen';
// import PartnerVerifyScreen from '../screens/PartnerVerifyScreen';
// import PartnerHelpScreen from '../screens/PartnerHelpScreen';
// import PartnerEarningsScreen from '../screens/PartnerEarningsScreen';
// import PartnerProfileScreen from '../screens/PartnerProfileScreen';

// Profile Management Screens - Commented out (don't exist)
// import ReferFriendScreen from '../screens/ReferFriendScreen';
// import RightToWorkScreen from '../screens/RightToWorkScreen';
// import PrivacyNoticesScreen from '../screens/PrivacyNoticesScreen';
// import TaxInformationScreen from '../screens/TaxInformationScreen';
// import PaymentMethodsScreen from '../screens/PaymentMethodsScreen';
// import SpecificationScreen from '../screens/SpecificationScreen';
// import ManageAddressScreen from '../screens/ManageAddressScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack navigation options
const defaultScreenOptions = {
  headerShown: false,
  gestureEnabled: false,
  animationEnabled: false,
};

// Custom card style interpolator for smooth transitions
const cardStyleInterpolator = ({
  current,
  next,
  inverted,
  layouts: {screen},
}) => ({
  cardStyle: {
    transform: [
      {
        translateX: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [screen.width, 0],
        }),
      },
    ],
  },
});

/**
 * Customer Tab Navigator
 * Bottom tab navigation for customer app
 */
function CustomerTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.secondary,
          borderTopWidth: 0,
          height: hp(60),
          paddingBottom: hp(8),
          paddingTop: hp(8),
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>
      {/* Using existing screens only */}
      <Tab.Screen
        name="Business"
        component={BusinessListingScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'business' : 'business-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'apps' : 'apps-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Help"
        component={HelpScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'help-circle' : 'help-circle-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'person' : 'person-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

/**
 * Partner Tab Navigator - Commented out since partner screens don't exist
 * Bottom tab navigation for partner/chef app
 */
/*
function PartnerTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.blackBase3,
          borderTopWidth: 0,
          height: hp(60),
          paddingBottom: hp(8),
          paddingTop: hp(8),
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>
      <Tab.Screen
        name="PartnerHome"
        component={PartnerHomeScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'home' : 'home-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Bookings"
        component={PartnerBookingsScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'calendar' : 'calendar-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Earnings"
        component={PartnerEarningsScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'wallet' : 'wallet-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={PartnerProfileScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <Icon
              name={focused ? 'person' : 'person-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
*/

/**
 * Main Stack Navigator
 * Contains all app screens and navigation flow
 */
const StackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={({navigation}) => ({
        cardStyleInterpolator,
        headerShown: false,
        animation: 'none',
        detachPreviousScreen: !navigation.isFocused(),
      })}>
      {/* Initial Screens */}
      <Stack.Screen
        name="SplashScreen"
        component={SplashScreenWrapper}
        options={defaultScreenOptions}
      />
      {/* Onboarding screen commented out - doesn't exist
      <Stack.Screen
        name="Onboarding"
        component={Onboarding}
        options={defaultScreenOptions}
      />
      */}

      {/* Authentication Screens */}
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="SignUpScreen"
        component={SignUpScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="ForgotPasswordScreen"
        component={ForgotPasswordScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="PersonalDetails"
        component={PersonalDetailsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="EmailVerificationScreen"
        component={EmailVerificationScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="ResetPasswordScreen"
        component={ResetPasswordScreen}
        options={defaultScreenOptions}
      />

      {/* Main Tab Navigators */}
      <Stack.Screen
        name="Main"
        component={CustomerTabNavigator}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="MainApp"
        component={AnimatedBottomTabNavigator}
        options={defaultScreenOptions}
      />
      {/* PartnerMain commented out - partner screens don't exist
      <Stack.Screen
        name="PartnerMain"
        component={PartnerTabNavigator}
        options={defaultScreenOptions}
      />
      */}

      {/* Business Screens from App.js */}
      <Stack.Screen
        name="BusinessDetail"
        component={BusinessDetailScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="CategoryDetail"
        component={CategoryDetailScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="MyListings"
        component={MyListingsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="BusinessListing"
        component={BusinessListingScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="EditListing"
        component={EditListingScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="ListingAnalytics"
        component={ListingAnalyticsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="MyReviews"
        component={MyReviewsScreen}
        options={defaultScreenOptions}
      />

      {/* Additional Business Screens */}
      <Stack.Screen
        name="AddListing"
        component={AddListingScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="AllListings"
        component={AllListingsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="Categories"
        component={CategoriesScreen}
        options={defaultScreenOptions}
      />

      {/* Account Menu Screens from App.js */}
      <Stack.Screen
        name="ListMyBusiness"
        component={ListMyBusinessScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="PersonalDetailsScreen"
        component={PersonalDetailsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="MyLocation"
        component={MyLocationScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="MySubscriptions"
        component={MySubscriptionsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="MyLeads"
        component={MyLeadsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="Support"
        component={SupportScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="Help"
        component={HelpScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="PrivacyPolicy"
        component={PrivacyPolicyScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="TermsConditions"
        component={TermsConditionsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="Account"
        component={AccountScreen}
        options={defaultScreenOptions}
      />

      {/* All other screens commented out as they don't exist */}
      {/* Setup Flow Screens - commented out (don't exist)
      <Stack.Screen
        name="SelectLocation"
        component={SelectLocation}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="SelectCuisine"
        component={SelectCuisine}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="ChefAvailability"
        component={ChefAvailability}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="DietaryPlanScreen"
        component={DietaryPlanScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="FoodType"
        component={FoodType}
        options={defaultScreenOptions}
      />
      */}

      {/* Individual Screens (accessible from tabs) - commented out (don't exist)
      <Stack.Screen
        name="MyBookingsScreen"
        component={MyBookingsScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="BookingDate"
        component={BookingDate}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={defaultScreenOptions}
      />
      <Stack.Screen
        name="ChefChat"
        component={ChefChat}
        options={defaultScreenOptions}
      />
      */}

      {/* All booking, partner, and profile management screens commented out */}
    </Stack.Navigator>
  );
};

// SplashScreen Wrapper to handle navigation
const SplashScreenWrapper = ({navigation}) => {

  const handleSplashComplete = (targetScreen = 'LoginScreen') => {
    // Navigate to the target screen based on authentication status
    navigation.replace(targetScreen);
  };

  return <SplashScreen onFinish={handleSplashComplete} />;
};

/**
 * Main Route Component
 * Root navigation component with NavigationContainer
 */
export default function Route({route, navigate}) {
  return (
    <View style={{flex: 1, backgroundColor: COLORS.white}}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.light_charcoal}
      />
      <NavigationContainer independent={true} ref={Navigation.navigationRef}>
        <StackNavigator />
      </NavigationContainer>
    </View>
  );
}
