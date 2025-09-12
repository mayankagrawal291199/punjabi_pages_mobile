/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {ThemeProvider} from './src/contexts/ThemeContext';
import Route from './src/navigation/Route';
import {SafeAreaView} from 'react-native-safe-area-context';
// import TrendingDealsDemo from './src/components/TrendingDealsDemo';

// Enable debugging in development
// if (__DEV__) {
//   const {LogBox} = require('react-native');
//   LogBox.ignoreLogs(['Warning:']); // Ignore specific warnings if needed
// }

const App = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <ThemeProvider>
        {/* <TrendingDealsDemo/> */}
        <Route />
      </ThemeProvider>
    </SafeAreaView>
  );
};

export default App;
