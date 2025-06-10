import React, {createContext, useContext, useState, useEffect} from 'react';
import {Appearance} from 'react-native';
import {SecureStorage, STORAGE_KEYS} from '../utils/storage';
import {lightTheme, darkTheme} from '../utils/AppManager';

const ThemeContext = createContext(undefined);

export const ThemeProvider = ({children}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    loadTheme();

    // Listen to system theme changes
    const subscription = Appearance.addChangeListener(({colorScheme}) => {
      if (colorScheme) {
        handleSystemThemeChange(colorScheme);
      }
    });

    return () => subscription?.remove();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await SecureStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      } else {
        // Use system theme as default
        const systemTheme = Appearance.getColorScheme();
        setIsDarkMode(systemTheme === 'dark');
      }
    } catch (error) {
      console.error('Error loading theme:', error);
      // Fallback to system theme
      const systemTheme = Appearance.getColorScheme();
      setIsDarkMode(systemTheme === 'dark');
    }
  };

  const handleSystemThemeChange = colorScheme => {
    // Only auto-switch if user hasn't manually set a preference
    SecureStorage.getItem(STORAGE_KEYS.THEME)
      .then(savedTheme => {
        if (savedTheme === null) {
          setIsDarkMode(colorScheme === 'dark');
        }
      })
      .catch(error => {
        console.error('Error checking saved theme:', error);
      });
  };

  const saveTheme = async isDark => {
    try {
      await SecureStorage.setItem(
        STORAGE_KEYS.THEME,
        isDark ? 'dark' : 'light',
      );
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    saveTheme(newTheme);
  };

  const setTheme = isDark => {
    setIsDarkMode(isDark);
    saveTheme(isDark);
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  const value = {
    theme,
    isDarkMode,
    toggleTheme,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
