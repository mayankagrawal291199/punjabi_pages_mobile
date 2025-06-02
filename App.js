/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState} from 'react';
import {View, StyleSheet, StatusBar, Platform} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {ThemeProvider, useTheme} from './src/contexts/ThemeContext';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import BusinessDetailScreen from './src/screens/BusinessDetailScreen';
import CategoryDetailScreen from './src/screens/CategoryDetailScreen';
import MyListingsScreen from './src/screens/MyListingsScreen';
import FavouritesScreen from './src/screens/FavouritesScreen';
import EditListingScreen from './src/screens/EditListingScreen';
import ListingAnalyticsScreen from './src/screens/ListingAnalyticsScreen';
import MyReviewsScreen from './src/screens/MyReviewsScreen';
import BusinessListingScreen from './src/screens/BusinessListingScreen';
import AnimatedBottomTabNavigator from './src/navigation/AnimatedBottomTabNavigator';
import AddBusinessModal from './src/components/AddBusinessModal';

// Import new screens
import ListMyBusinessScreen from './src/screens/ListMyBusinessScreen';
import PersonalDetailsScreen from './src/screens/PersonalDetailsScreen';
import MyLocationScreen from './src/screens/MyLocationScreen';
import MySubscriptionsScreen from './src/screens/MySubscriptionsScreen';
import MyLeadsScreen from './src/screens/MyLeadsScreen';
import SupportScreen from './src/screens/SupportScreen';
import PrivacyPolicyScreen from './src/screens/PrivacyPolicyScreen';
import TermsConditionsScreen from './src/screens/TermsConditionsScreen';

const Stack = createStackNavigator();

const AppContent = () => {
  const {theme} = useTheme();
  const [showAddBusinessModal, setShowAddBusinessModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleSignUp = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleBusinessSubmit = businessData => {
    // Handle business submission - could save to state, send to API, etc.
    console.log('Business submitted:', businessData);
    setShowAddBusinessModal(false);
  };

  return (
    <NavigationContainer>
      <View
        style={[styles.container, {backgroundColor: theme.colors.background}]}>
        <StatusBar
          barStyle={
            theme.colors.background === '#121212'
              ? 'light-content'
              : 'dark-content'
          }
          backgroundColor={theme.colors.primary}
          translucent={Platform.OS === 'android'}
        />

        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            gestureEnabled: true,
            cardStyle: {backgroundColor: theme.colors.background},
          }}
          initialRouteName={
            showSplash ? 'Splash' : isLoggedIn ? 'MainApp' : 'Login'
          }>
          {showSplash ? (
            <Stack.Screen name="Splash">
              {props => (
                <SplashScreen {...props} onFinish={handleSplashFinish} />
              )}
            </Stack.Screen>
          ) : !isLoggedIn ? (
            <>
              <Stack.Screen name="Login">
                {props => (
                  <LoginScreen
                    {...props}
                    onLogin={handleLogin}
                    onNavigateToSignup={() =>
                      props.navigation.navigate('SignUp')
                    }
                    onNavigateToForgotPassword={() =>
                      props.navigation.navigate('ForgotPassword')
                    }
                  />
                )}
              </Stack.Screen>
              <Stack.Screen name="SignUp">
                {props => (
                  <SignUpScreen
                    {...props}
                    onSignUp={handleSignUp}
                    onNavigateToLogin={() => props.navigation.navigate('Login')}
                  />
                )}
              </Stack.Screen>
              <Stack.Screen name="ForgotPassword">
                {props => (
                  <ForgotPasswordScreen
                    {...props}
                    onBack={() => props.navigation.navigate('Login')}
                  />
                )}
              </Stack.Screen>
            </>
          ) : (
            <>
              <Stack.Screen
                name="MainApp"
                component={AnimatedBottomTabNavigator}
              />
              <Stack.Screen
                name="BusinessDetail"
                component={BusinessDetailScreen}
              />
              <Stack.Screen
                name="CategoryDetail"
                component={CategoryDetailScreen}
              />
              <Stack.Screen name="MyListings" component={MyListingsScreen} />
              <Stack.Screen name="Favourites" component={FavouritesScreen} />
              <Stack.Screen
                name="BusinessListing"
                component={BusinessListingScreen}
              />

              {/* Listing Management Screens */}
              <Stack.Screen name="EditListing" component={EditListingScreen} />
              <Stack.Screen
                name="ListingAnalytics"
                component={ListingAnalyticsScreen}
              />

              {/* Profile Related Screens */}
              <Stack.Screen name="MyReviews" component={MyReviewsScreen} />

              {/* Account Menu Screens */}
              <Stack.Screen
                name="ListMyBusiness"
                component={ListMyBusinessScreen}
              />
              <Stack.Screen
                name="PersonalDetails"
                component={PersonalDetailsScreen}
              />
              <Stack.Screen name="MyLocation" component={MyLocationScreen} />
              <Stack.Screen
                name="MySubscriptions"
                component={MySubscriptionsScreen}
              />
              <Stack.Screen name="MyLeads" component={MyLeadsScreen} />
              <Stack.Screen name="Support" component={SupportScreen} />
              <Stack.Screen
                name="PrivacyPolicy"
                component={PrivacyPolicyScreen}
              />
              <Stack.Screen
                name="TermsConditions"
                component={TermsConditionsScreen}
              />

              <Stack.Screen name="PromoteListing">
                {props => (
                  <View
                    style={[
                      styles.placeholderScreen,
                      {backgroundColor: theme.colors.background},
                    ]}>
                    <StatusBar backgroundColor={theme.colors.primary} />
                    {/* Placeholder for PromoteListing screen - to be implemented */}
                  </View>
                )}
              </Stack.Screen>

              <Stack.Screen name="AddListing">
                {props => (
                  <View
                    style={[
                      styles.placeholderScreen,
                      {backgroundColor: theme.colors.background},
                    ]}>
                    <StatusBar backgroundColor={theme.colors.primary} />
                    {/* Placeholder for AddListing screen - to be implemented */}
                  </View>
                )}
              </Stack.Screen>

              <Stack.Screen name="Subscription">
                {props => (
                  <View
                    style={[
                      styles.placeholderScreen,
                      {backgroundColor: theme.colors.background},
                    ]}>
                    <StatusBar backgroundColor={theme.colors.primary} />
                    {/* Placeholder for Subscription screen - to be implemented */}
                  </View>
                )}
              </Stack.Screen>

              <Stack.Screen name="Help">
                {props => (
                  <View
                    style={[
                      styles.placeholderScreen,
                      {backgroundColor: theme.colors.background},
                    ]}>
                    <StatusBar backgroundColor={theme.colors.primary} />
                    {/* Placeholder for Help screen - to be implemented */}
                  </View>
                )}
              </Stack.Screen>
            </>
          )}
        </Stack.Navigator>

        {/* Add Business Modal */}
        <AddBusinessModal
          visible={showAddBusinessModal}
          onClose={() => setShowAddBusinessModal(false)}
          onSubmit={handleBusinessSubmit}
        />
      </View>
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  placeholderScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
