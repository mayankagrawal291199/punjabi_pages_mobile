/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import BusinessDetailScreen from './src/screens/BusinessDetailScreen';
import CategoryDetailScreen from './src/screens/CategoryDetailScreen';
import AnimatedBottomTabNavigator from './src/navigation/AnimatedBottomTabNavigator';
import AddBusinessModal from './src/components/AddBusinessModal';

const Stack = createStackNavigator();

const AppContent: React.FC = () => {
  const { theme } = useTheme();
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

  return (
    <NavigationContainer>
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <StatusBar 
          barStyle={theme.colors.background === '#121212' ? 'light-content' : 'dark-content'}
          backgroundColor={theme.colors.primary}
          translucent={Platform.OS === 'android'}
        />
        
        <Stack.Navigator 
          screenOptions={{ 
            headerShown: false,
            gestureEnabled: true,
            cardStyle: { backgroundColor: theme.colors.background },
          }}
          initialRouteName={showSplash ? "Splash" : (isLoggedIn ? "MainApp" : "Login")}
        >
          {showSplash ? (
            <Stack.Screen name="Splash">
              {(props) => <SplashScreen {...props} onFinish={handleSplashFinish} />}
            </Stack.Screen>
          ) : !isLoggedIn ? (
            <>
              <Stack.Screen name="Login">
                {(props) => (
                  <LoginScreen
                    {...props}
                    onLogin={handleLogin}
                    onNavigateToSignup={() => props.navigation.navigate('SignUp')}
                    onNavigateToForgotPassword={() => props.navigation.navigate('ForgotPassword')}
                  />
                )}
              </Stack.Screen>
              <Stack.Screen name="SignUp">
                {(props) => (
                  <SignUpScreen
                    {...props}
                    onSignUp={handleSignUp}
                    onNavigateToLogin={() => props.navigation.navigate('Login')}
                  />
                )}
              </Stack.Screen>
              <Stack.Screen name="ForgotPassword">
                {(props) => (
                  <ForgotPasswordScreen
                    {...props}
                    onBack={() => props.navigation.navigate('Login')}
                  />
                )}
              </Stack.Screen>
            </>
          ) : (
            <>
              <Stack.Screen name="MainApp" component={AnimatedBottomTabNavigator} />
              <Stack.Screen name="BusinessDetail" component={BusinessDetailScreen} />
              <Stack.Screen name="CategoryDetail" component={CategoryDetailScreen} />
            </>
          )}
        </Stack.Navigator>
        
        {/* Add Business Modal */}
        <AddBusinessModal
          visible={showAddBusinessModal}
          onClose={() => setShowAddBusinessModal(false)}
        />
      </View>
    </NavigationContainer>
  );
};

const App: React.FC = () => {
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
});

export default App;
