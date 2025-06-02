import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert,
  Animated,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';

const MyLocationScreen = ({navigation}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [locationData, setLocationData] = useState({
    address: '123 Main Street',
    city: 'Toronto',
    province: 'Ontario',
    postalCode: 'M5V 3A8',
    country: 'Canada',
    latitude: 43.6532,
    longitude: -79.3832,
  });

  const [preferences, setPreferences] = useState({
    shareLocation: true,
    autoDetect: false,
    showInDirectory: true,
    allowBusinessContact: true,
  });

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleInputChange = (field, value) => {
    setLocationData(prev => ({...prev, [field]: value}));
  };

  const handlePreferenceChange = (field, value) => {
    setPreferences(prev => ({...prev, [field]: value}));
  };

  const handleCurrentLocation = () => {
    Alert.alert(
      'Get Current Location',
      'This will use your device GPS to get your current location.',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Allow', onPress: () => console.log('Getting current location')},
      ],
    );
  };

  const handleSave = () => {
    Alert.alert('Success', 'Location settings saved successfully!');
  };

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle="light-content"
      />

      {/* Header */}
      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {color: theme.colors.textInverse}]}>
          My Location
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Current Location */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Current Location
            </Text>

            <TouchableOpacity
              style={[
                styles.currentLocationButton,
                {borderColor: theme.colors.primary},
              ]}
              onPress={handleCurrentLocation}>
              <Icon name="my-location" size={24} color={theme.colors.primary} />
              <Text
                style={[
                  styles.currentLocationText,
                  {color: theme.colors.primary},
                ]}>
                Use Current Location
              </Text>
            </TouchableOpacity>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Street Address
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                value={locationData.address}
                onChangeText={value => handleInputChange('address', value)}
                placeholder="Enter street address"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, {flex: 1, marginRight: 10}]}>
                <Text style={[styles.label, {color: theme.colors.text}]}>
                  City
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  value={locationData.city}
                  onChangeText={value => handleInputChange('city', value)}
                  placeholder="City"
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>

              <View style={[styles.inputGroup, {flex: 1, marginLeft: 10}]}>
                <Text style={[styles.label, {color: theme.colors.text}]}>
                  Province
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  value={locationData.province}
                  onChangeText={value => handleInputChange('province', value)}
                  placeholder="Province"
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, {flex: 1, marginRight: 10}]}>
                <Text style={[styles.label, {color: theme.colors.text}]}>
                  Postal Code
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  value={locationData.postalCode}
                  onChangeText={value => handleInputChange('postalCode', value)}
                  placeholder="Postal Code"
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>

              <View style={[styles.inputGroup, {flex: 1, marginLeft: 10}]}>
                <Text style={[styles.label, {color: theme.colors.text}]}>
                  Country
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  value={locationData.country}
                  onChangeText={value => handleInputChange('country', value)}
                  placeholder="Country"
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>
            </View>
          </View>

          {/* Location Preferences */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Location Preferences
            </Text>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <Text
                  style={[styles.preferenceTitle, {color: theme.colors.text}]}>
                  Share Location
                </Text>
                <Text
                  style={[
                    styles.preferenceDescription,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Allow businesses to see your location for better
                  recommendations
                </Text>
              </View>
              <Switch
                value={preferences.shareLocation}
                onValueChange={value =>
                  handlePreferenceChange('shareLocation', value)
                }
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primaryLight,
                }}
                thumbColor={
                  preferences.shareLocation
                    ? theme.colors.primary
                    : theme.colors.textSecondary
                }
              />
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <Text
                  style={[styles.preferenceTitle, {color: theme.colors.text}]}>
                  Auto-Detect Location
                </Text>
                <Text
                  style={[
                    styles.preferenceDescription,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Automatically update your location when you move
                </Text>
              </View>
              <Switch
                value={preferences.autoDetect}
                onValueChange={value =>
                  handlePreferenceChange('autoDetect', value)
                }
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primaryLight,
                }}
                thumbColor={
                  preferences.autoDetect
                    ? theme.colors.primary
                    : theme.colors.textSecondary
                }
              />
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <Text
                  style={[styles.preferenceTitle, {color: theme.colors.text}]}>
                  Show in Directory
                </Text>
                <Text
                  style={[
                    styles.preferenceDescription,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Display your location in the business directory
                </Text>
              </View>
              <Switch
                value={preferences.showInDirectory}
                onValueChange={value =>
                  handlePreferenceChange('showInDirectory', value)
                }
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primaryLight,
                }}
                thumbColor={
                  preferences.showInDirectory
                    ? theme.colors.primary
                    : theme.colors.textSecondary
                }
              />
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <Text
                  style={[styles.preferenceTitle, {color: theme.colors.text}]}>
                  Allow Business Contact
                </Text>
                <Text
                  style={[
                    styles.preferenceDescription,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Let businesses contact you based on your location
                </Text>
              </View>
              <Switch
                value={preferences.allowBusinessContact}
                onValueChange={value =>
                  handlePreferenceChange('allowBusinessContact', value)
                }
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primaryLight,
                }}
                thumbColor={
                  preferences.allowBusinessContact
                    ? theme.colors.primary
                    : theme.colors.textSecondary
                }
              />
            </View>
          </View>

          {/* Coordinates */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Coordinates
            </Text>

            <View style={styles.coordinatesContainer}>
              <View style={styles.coordinateItem}>
                <Text
                  style={[
                    styles.coordinateLabel,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Latitude
                </Text>
                <Text
                  style={[styles.coordinateValue, {color: theme.colors.text}]}>
                  {locationData.latitude.toFixed(6)}
                </Text>
              </View>

              <View style={styles.coordinateItem}>
                <Text
                  style={[
                    styles.coordinateLabel,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Longitude
                </Text>
                <Text
                  style={[styles.coordinateValue, {color: theme.colors.text}]}>
                  {locationData.longitude.toFixed(6)}
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.saveButton, {backgroundColor: theme.colors.primary}]}
            onPress={handleSave}>
            <Text
              style={[
                styles.saveButtonText,
                {color: theme.colors.textInverse},
              ]}>
              Save Location Settings
            </Text>
          </TouchableOpacity>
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
    padding: 20,
  },
  section: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  currentLocationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 8,
    paddingVertical: 15,
    marginBottom: 20,
  },
  currentLocationText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  preferenceInfo: {
    flex: 1,
    marginRight: 15,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  preferenceDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  coordinatesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  coordinateItem: {
    flex: 1,
    alignItems: 'center',
  },
  coordinateLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  coordinateValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  saveButton: {
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MyLocationScreen;
