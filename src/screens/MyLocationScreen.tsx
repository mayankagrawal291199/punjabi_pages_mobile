import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Switch,
  Alert,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';

const MyLocationScreen = () => {
  const { theme, isDarkMode } = useTheme();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [locationSettings, setLocationSettings] = useState({
    enableLocation: true,
    shareLocation: false,
    autoDetect: true,
    showNearbyBusinesses: true,
  });

  const [currentLocation] = useState({
    address: '123 Main Street, Toronto, ON M5V 3A8',
    coordinates: '43.6532° N, 79.3832° W',
  });

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleToggle = (setting: string) => {
    setLocationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev],
    }));
  };

  const handleUpdateLocation = () => {
    Alert.alert('Update Location', 'Detecting your current location...');
  };

  const handleManualLocation = () => {
    Alert.alert('Manual Location', 'Navigate to manual location entry');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar 
        backgroundColor={theme.colors.primary} 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
      />
      
      {/* Header */}
      <LinearGradient colors={theme.colors.gradientPrimary} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.textInverse }]}>
          My Location
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Current Location */}
          <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Current Location
            </Text>
            
            <View style={styles.locationCard}>
              <Icon name="location-on" size={24} color={theme.colors.primary} />
              <View style={styles.locationInfo}>
                <Text style={[styles.locationAddress, { color: theme.colors.text }]}>
                  {currentLocation.address}
                </Text>
                <Text style={[styles.locationCoords, { color: theme.colors.textSecondary }]}>
                  {currentLocation.coordinates}
                </Text>
              </View>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={handleUpdateLocation} style={styles.actionButton}>
                <LinearGradient colors={theme.colors.gradientPrimary} style={styles.gradientButton}>
                  <Icon name="my-location" size={20} color={theme.colors.textInverse} />
                  <Text style={[styles.buttonText, { color: theme.colors.textInverse }]}>
                    Update Location
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity onPress={handleManualLocation} style={styles.actionButton}>
                <View style={[styles.outlineButton, { borderColor: theme.colors.border }]}>
                  <Icon name="edit-location" size={20} color={theme.colors.primary} />
                  <Text style={[styles.outlineButtonText, { color: theme.colors.primary }]}>
                    Manual Entry
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Location Settings */}
          <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Location Settings
            </Text>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="location-on" size={24} color={theme.colors.primary} />
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                    Enable Location Services
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.textSecondary }]}>
                    Allow app to access your location
                  </Text>
                </View>
              </View>
              <Switch
                value={locationSettings.enableLocation}
                onValueChange={() => handleToggle('enableLocation')}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={locationSettings.enableLocation ? theme.colors.textInverse : theme.colors.textSecondary}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="share-location" size={24} color={theme.colors.primary} />
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                    Share Location
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.textSecondary }]}>
                    Share your location with businesses
                  </Text>
                </View>
              </View>
              <Switch
                value={locationSettings.shareLocation}
                onValueChange={() => handleToggle('shareLocation')}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={locationSettings.shareLocation ? theme.colors.textInverse : theme.colors.textSecondary}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="gps-fixed" size={24} color={theme.colors.primary} />
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                    Auto-Detect Location
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.textSecondary }]}>
                    Automatically detect location changes
                  </Text>
                </View>
              </View>
              <Switch
                value={locationSettings.autoDetect}
                onValueChange={() => handleToggle('autoDetect')}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={locationSettings.autoDetect ? theme.colors.textInverse : theme.colors.textSecondary}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="near-me" size={24} color={theme.colors.primary} />
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                    Show Nearby Businesses
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.textSecondary }]}>
                    Display businesses near your location
                  </Text>
                </View>
              </View>
              <Switch
                value={locationSettings.showNearbyBusinesses}
                onValueChange={() => handleToggle('showNearbyBusinesses')}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={locationSettings.showNearbyBusinesses ? theme.colors.textInverse : theme.colors.textSecondary}
              />
            </View>
          </View>

          {/* Location History */}
          <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Recent Locations
            </Text>

            <TouchableOpacity style={styles.historyItem}>
              <Icon name="history" size={20} color={theme.colors.textSecondary} />
              <Text style={[styles.historyText, { color: theme.colors.text }]}>
                Downtown Toronto
              </Text>
              <Text style={[styles.historyTime, { color: theme.colors.textSecondary }]}>
                2 hours ago
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.historyItem}>
              <Icon name="history" size={20} color={theme.colors.textSecondary} />
              <Text style={[styles.historyText, { color: theme.colors.text }]}>
                Mississauga, ON
              </Text>
              <Text style={[styles.historyTime, { color: theme.colors.textSecondary }]}>
                Yesterday
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.clearHistoryButton}>
              <Text style={[styles.clearHistoryText, { color: theme.colors.error }]}>
                Clear Location History
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 25,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  locationInfo: {
    marginLeft: 15,
    flex: 1,
  },
  locationAddress: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  locationCoords: {
    fontSize: 14,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 0.48,
  },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  outlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  outlineButtonText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 15,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  historyText: {
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  historyTime: {
    fontSize: 14,
  },
  clearHistoryButton: {
    alignItems: 'center',
    paddingVertical: 15,
    marginTop: 10,
  },
  clearHistoryText: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default MyLocationScreen; 