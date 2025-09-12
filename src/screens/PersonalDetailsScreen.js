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
  Image,
  ActivityIndicator,
  RefreshControl,
  Platform,
  Modal,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import Request from '../api/Request';
import StorageService from '../utils/StorageService';
import SecureStorage, {STORAGE_KEYS} from '../utils/storage';

const PersonalDetailsScreen = ({navigation}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [personalData, setPersonalData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    country: '',
    occupation: '',
    company: '',
    bio: '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [cities, setCities] = useState([]);
  const [states, setStates] = useState([]);
  const [profileImage, setProfileImage] = useState(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);
  const [showStateModal, setShowStateModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Function to fetch user profile
  const fetchUserProfile = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Get user ID from storage or use a default one for testing
      // In a real app, you would get this from login response or user context
      // const userDetails = await StorageService.getItem(
      //   StorageService.STORAGE_KEYS.USER_DETAILS,
      // );
      const userDetails = await SecureStorage.getObject(STORAGE_KEYS.USER_DATA);
      console.log('userDetails', userDetails?.id);

      const userId = userDetails?.id || '6849a2e58c3a3b9adfc41748'; // Using the ID from Postman for testing

      const response = await Request.get(`businesses/user/${userId}`);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load user profile. Please try again.',
        );
        return;
      }

      if (response && response.success) {
        const userData = response.data;
        console.log('userDatauserData', userData);

        // Map the API response to our local state structure
        setPersonalData({
          firstName: userData.name || '',
          lastName: '',
          email: userData.email || '',
          phone: userData.phoneNumber || '',
          dateOfBirth: userData.dateOfBirth || '',
          gender: userData.gender || '',
          address: userData.addressInformation?.line1 || '',
          city: userData.addressInformation?.city || '',
          province: userData.addressInformation?.province || '',
          postalCode: userData.addressInformation?.postalCode || '',
          country: userData.addressInformation?.country || '',
          occupation: userData.personalInformation?.occupation || '',
          company: userData.personalInformation?.company || '',
          bio: userData.personalInformation?.bio || '',
          profileImageUrl: userData.profilePicture || '',
        });

        // Set profile image if available
        if (userData.profileImageUrl) {
          setProfileImage(userData.profileImageUrl);
        }
      } else {
        setError('Failed to fetch user profile');
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      setError('Failed to load user profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Function to update user profile
  const updateUserProfile = async () => {
    try {
      setIsUpdating(true);
      setError(null);

      const userDetails = await SecureStorage.getObject(STORAGE_KEYS.USER_DATA);
      const userId = userDetails?.id || '6849a2e58c3a3b9adfc41748';

      const updateData = {
        phoneNumber: personalData.phone,
        dateOfBirth: personalData.dateOfBirth, // This will be in YYYY-MM-DD format
        gender: personalData.gender,
        profilePicture: personalData.profileImageUrl,
        name: personalData.firstName,
        addressInformation: {
          line1: personalData.address,
          line2: '',
          city: personalData.city,
          province: personalData.province,
          postalCode: personalData.postalCode,
          country: personalData.country,
        },
        personalInformation: {
          occupation: personalData.occupation,
          company: personalData.company,
          bio: personalData.bio,
        },
      };

      console.log('Update data:', updateData);

      const response = await Request.put(
        'businesses/update-profile',
        updateData,
      );
      console.log('responseresponse', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to update profile. Please try again.',
        );
        return;
      }

      if (response && response.message === 'Profile updated successfully') {
        Alert.alert('Success', 'Personal details updated successfully!');
        setIsEditing(false);
        // Refresh the profile data
        await fetchUserProfile();
      } else {
        setError('Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating user profile:', error);
      setError('Failed to update profile. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  // Function to fetch cities
  const fetchCities = async (country = 'Australia') => {
    try {
      const response = await Request.get('location/cities');
      console.log('fetchCitiesresponseresponse', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load cities. Please try again.',
        );
        return;
      }

      if (response && response.cities) {
        setCities(response.cities);
      }
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  // Function to fetch states
  const fetchStates = async () => {
    try {
      const response = await Request.get('location/states');

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load states. Please try again.',
        );
        return;
      }

      if (response && Array.isArray(response)) {
        setStates(response);
      }
    } catch (error) {
      console.error('Error fetching states:', error);
    }
  };

  // Function to handle image upload
  const handleImageUpload = () => {
    Alert.alert(
      'Update Profile Picture',
      'Choose how you want to update your profile picture',
      [
        {text: 'Camera', onPress: () => selectImage('camera')},
        {text: 'Gallery', onPress: () => selectImage('gallery')},
        {text: 'Cancel', style: 'cancel'},
      ],
    );
  };

  // Function to select image from camera or gallery
  const selectImage = async source => {
    try {
      const options = {
        mediaType: 'photo',
        quality: 0.8,
        maxWidth: 512,
        maxHeight: 512,
        includeBase64: false,
        allowsEditing: true,
        aspect: [1, 1],
      };

      let result;
      if (source === 'camera') {
        result = await launchCamera(options);
      } else {
        result = await launchImageLibrary(options);
      }

      if (result.assets && result.assets.length > 0) {
        await uploadProfileImage(result.assets[0]);
      }
    } catch (error) {
      console.error('Error selecting image:', error);
      Alert.alert('Error', 'Failed to select image. Please try again.');
    }
  };

  // Function to upload profile image
  const uploadProfileImage = async image => {
    setIsUploadingImage(true);
    try {
      const formData = new FormData();

      formData.append('files', {
        uri: image.uri,
        type: image.type || 'image/jpeg',
        name: image.fileName || 'profile_image.jpg',
      });

      console.log('Uploading profile image to API...', formData);
      const response = await Request.post('upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('Upload response:', response);

      if (response && response.urls && response.urls.length > 0) {
        const imageUrl = response.urls[0]; // Get the first uploaded image URL
        setProfileImage(imageUrl);
        Alert.alert('Success', 'Profile picture updated successfully!');

        // Update the profile data with new image URL
        setPersonalData(prev => ({
          ...prev,
          profileImageUrl: imageUrl,
        }));
      } else {
        throw new Error(response?.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Error uploading profile image:', error);
      Alert.alert('Error', 'Failed to upload profile image. Please try again.');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Function to handle city selection
  const handleCitySelect = city => {
    setPersonalData(prev => ({...prev, city}));
    setShowCityModal(false);
  };

  // Function to handle state selection
  const handleStateSelect = state => {
    setPersonalData(prev => ({...prev, province: state.name}));
    setShowStateModal(false);
  };

  // Function to handle date picker
  const handleDateChange = (event, selectedDate) => {
    if (selectedDate && event.type !== 'dismissed') {
      setSelectedDate(selectedDate);
      const formattedDate = selectedDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD
      setPersonalData(prev => ({...prev, dateOfBirth: formattedDate}));
    }
    setShowDatePicker(false);
  };

  // Function to show date picker
  const showDatePickerModal = () => {
    if (personalData.dateOfBirth) {
      const [year, month, day] = personalData.dateOfBirth.split('-');
      setSelectedDate(
        new Date(parseInt(year), parseInt(month) - 1, parseInt(day)),
      );
    }
    setShowDatePicker(true);
  };

  useEffect(() => {
    fetchUserProfile();
    fetchCities();
    fetchStates();

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleInputChange = (field, value) => {
    setPersonalData(prev => ({...prev, [field]: value}));
  };

  const handleSave = () => {
    updateUserProfile();
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data if needed
  };

  // const handleImageUpload = () => {
  //   Alert.alert(
  //     'Update Profile Picture',
  //     'Choose how you want to update your profile picture',
  //     [
  //       {text: 'Camera', onPress: () => console.log('Camera selected')},
  //       {text: 'Gallery', onPress: () => console.log('Gallery selected')},
  //       {text: 'Cancel', style: 'cancel'},
  //     ],
  //   );
  // };

  const renderField = (
    label,
    field,
    placeholder,
    keyboardType = 'default',
    multiline = false,
  ) => (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, {color: theme.colors.text}]}>{label}</Text>
      {isEditing ? (
        <TextInput
          style={[
            multiline ? styles.textArea : styles.input,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
              borderColor: theme.colors.border,
            },
          ]}
          value={personalData[field]}
          onChangeText={value => handleInputChange(field, value)}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
        />
      ) : (
        <View
          style={[
            styles.displayField,
            {backgroundColor: theme.colors.surface},
          ]}>
          <Text style={[styles.displayText, {color: theme.colors.text}]}>
            {personalData[field] || 'Not provided'}
          </Text>
        </View>
      )}
    </View>
  );

  const renderDropdownField = (
    label,
    field,
    options,
    showModal,
    onPress,
    onSelect,
    displayKey = null,
  ) => (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, {color: theme.colors.text}]}>{label}</Text>
      {isEditing ? (
        <TouchableOpacity
          style={[
            styles.dropdownButton,
            {
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={onPress}>
          <Text
            style={[
              styles.dropdownButtonText,
              {
                color: personalData[field]
                  ? theme.colors.text
                  : theme.colors.textSecondary,
              },
            ]}>
            {personalData[field] || `Select ${label.toLowerCase()}`}
          </Text>
          <Icon
            name="keyboard-arrow-down"
            size={20}
            color={theme.colors.textSecondary}
          />
        </TouchableOpacity>
      ) : (
        <View
          style={[
            styles.displayField,
            {backgroundColor: theme.colors.surface},
          ]}>
          <Text style={[styles.displayText, {color: theme.colors.text}]}>
            {personalData[field] || 'Not provided'}
          </Text>
        </View>
      )}
    </View>
  );

  const renderDateField = (label, field) => (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, {color: theme.colors.text}]}>{label}</Text>
      {isEditing ? (
        <TouchableOpacity
          style={[
            styles.dropdownButton,
            {
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={showDatePickerModal}>
          <Text
            style={[
              styles.dropdownButtonText,
              {
                color: personalData[field]
                  ? theme.colors.text
                  : theme.colors.textSecondary,
              },
            ]}>
            {personalData[field] || 'Select date'}
          </Text>
          <Icon
            name="calendar-today"
            size={20}
            color={theme.colors.textSecondary}
          />
        </TouchableOpacity>
      ) : (
        <View
          style={[
            styles.displayField,
            {backgroundColor: theme.colors.surface},
          ]}>
          <Text style={[styles.displayText, {color: theme.colors.text}]}>
            {personalData[field] || 'Not provided'}
          </Text>
        </View>
      )}
    </View>
  );

  // Show loading state
  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.container, {backgroundColor: theme.colors.background}]}>
        <StatusBar
          backgroundColor={theme.colors.primary}
          barStyle="light-content"
        />
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Icon
              name="arrow-back"
              size={24}
              color={theme.colors.textInverse}
            />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, {color: theme.colors.textInverse}]}>
            Personal Details
          </Text>
          <View style={styles.editButton} />
        </LinearGradient>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={[styles.loadingText, {color: theme.colors.text}]}>
            Loading profile...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Show error state
  if (error) {
    return (
      <SafeAreaView
        style={[styles.container, {backgroundColor: theme.colors.background}]}>
        <StatusBar
          backgroundColor={theme.colors.primary}
          barStyle="light-content"
        />
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Icon
              name="arrow-back"
              size={24}
              color={theme.colors.textInverse}
            />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, {color: theme.colors.textInverse}]}>
            Personal Details
          </Text>
          <TouchableOpacity
            onPress={fetchUserProfile}
            style={styles.editButton}>
            <Icon name="refresh" size={24} color={theme.colors.textInverse} />
          </TouchableOpacity>
        </LinearGradient>
        <View style={styles.errorContainer}>
          <Icon
            name="error"
            size={48}
            color={theme.colors.error || '#ff6b6b'}
          />
          <Text style={[styles.errorText, {color: theme.colors.text}]}>
            {error}
          </Text>
          <TouchableOpacity
            style={[
              styles.retryButton,
              {backgroundColor: theme.colors.primary},
            ]}
            onPress={fetchUserProfile}>
            <Text
              style={[
                styles.retryButtonText,
                {color: theme.colors.textInverse},
              ]}>
              Retry
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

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
          Personal Details
        </Text>
        <TouchableOpacity
          onPress={() => setIsEditing(!isEditing)}
          style={styles.editButton}>
          <Icon
            name={isEditing ? 'close' : 'edit'}
            size={24}
            color={theme.colors.textInverse}
          />
        </TouchableOpacity>
      </LinearGradient>

      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={fetchUserProfile}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
            />
          }>
          {/* Profile Picture Section */}
          <View
            style={[
              styles.profileSection,
              {backgroundColor: theme.colors.surface},
            ]}>
            <TouchableOpacity
              onPress={handleImageUpload}
              style={styles.profileImageContainer}
              disabled={isUploadingImage}>
              {isUploadingImage ? (
                <View
                  style={[styles.profileImage, styles.uploadingImageContainer]}>
                  <ActivityIndicator
                    size="large"
                    color={theme.colors.primary}
                  />
                  <Text
                    style={[styles.uploadingText, {color: theme.colors.text}]}>
                    Uploading...
                  </Text>
                </View>
              ) : (
                <>
                  <Image
                    source={
                      profileImage || personalData.profileImageUrl
                        ? {uri: profileImage || personalData.profileImageUrl}
                        : {
                            uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                          }
                    }
                    style={styles.profileImage}
                  />
                  <View
                    style={[
                      styles.cameraIcon,
                      {backgroundColor: theme.colors.primary},
                    ]}>
                    <Icon
                      name="camera-alt"
                      size={16}
                      color={theme.colors.textInverse}
                    />
                  </View>
                </>
              )}
            </TouchableOpacity>
            <Text style={[styles.profileName, {color: theme.colors.text}]}>
              {personalData.firstName} {personalData.lastName}
            </Text>
            <Text
              style={[
                styles.profileEmail,
                {color: theme.colors.textSecondary},
              ]}>
              {personalData.email}
            </Text>
          </View>

          {/* Basic Information */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Basic Information
            </Text>

            <View style={styles.row}>
              <View style={[styles.halfWidth, {marginRight: 10}]}>
                {renderField('First Name', 'firstName', 'Enter first name')}
              </View>
              {/* <View style={[styles.halfWidth, {marginLeft: 10}]}>
                {renderField('Last Name', 'lastName', 'Enter last name')}
              </View> */}
            </View>

            {renderField(
              'Email Address',
              'email',
              'Enter email address',
              'email-address',
            )}
            {renderField(
              'Phone Number',
              'phone',
              'Enter phone number',
              'phone-pad',
            )}
            {renderDateField('Date of Birth', 'dateOfBirth')}
            {renderField('Gender', 'gender', 'Enter gender')}
          </View>

          {/* Address Information */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Address Information
            </Text>

            {renderField('Street Address', 'address', 'Enter street address')}

            <View style={styles.row}>
              <View style={[styles.halfWidth, {marginRight: 10}]}>
                {renderDropdownField(
                  'City',
                  'city',
                  cities,
                  showCityModal,
                  () => setShowCityModal(true),
                  handleCitySelect,
                )}
              </View>
              <View style={[styles.halfWidth, {marginLeft: 10}]}>
                {renderDropdownField(
                  'Province',
                  'province',
                  states,
                  showStateModal,
                  () => setShowStateModal(true),
                  handleStateSelect,
                  'name',
                )}
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.halfWidth, {marginRight: 10}]}>
                {renderField('Postal Code', 'postalCode', 'Enter postal code')}
              </View>
              <View style={[styles.halfWidth, {marginLeft: 10}]}>
                {renderField('Country', 'country', 'Enter country')}
              </View>
            </View>
          </View>

          {/* Professional Information */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Professional Information
            </Text>

            {renderField('Occupation', 'occupation', 'Enter occupation')}
            {renderField('Company', 'company', 'Enter company name')}
            {renderField(
              'Bio',
              'bio',
              'Tell us about yourself...',
              'default',
              true,
            )}
          </View>

          {/* Action Buttons */}
          {isEditing && (
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[
                  styles.cancelButton,
                  {backgroundColor: theme.colors.border},
                ]}
                onPress={handleCancel}
                disabled={isUpdating}>
                <Text
                  style={[
                    styles.cancelButtonText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  {backgroundColor: theme.colors.primary},
                ]}
                onPress={handleSave}
                disabled={isUpdating}>
                {isUpdating ? (
                  <ActivityIndicator
                    size="small"
                    color={theme.colors.textInverse}
                  />
                ) : (
                  <Text
                    style={[
                      styles.saveButtonText,
                      {color: theme.colors.textInverse},
                    ]}>
                    Save Changes
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </Animated.View>

      {/* City Selection Modal */}
      <Modal
        visible={showCityModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCityModal(false)}>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              {backgroundColor: theme.colors.surface},
            ]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
                Select City
              </Text>
              <TouchableOpacity
                onPress={() => setShowCityModal(false)}
                style={styles.closeButton}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScrollView}>
              {cities.map((city, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.modalItem,
                    {
                      backgroundColor:
                        personalData.city === city
                          ? theme.colors.primary
                          : 'transparent',
                    },
                  ]}
                  onPress={() => handleCitySelect(city)}>
                  <Text
                    style={[
                      styles.modalItemText,
                      {
                        color:
                          personalData.city === city
                            ? theme.colors.textInverse
                            : theme.colors.text,
                      },
                    ]}>
                    {city}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* State Selection Modal */}
      <Modal
        visible={showStateModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowStateModal(false)}>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              {backgroundColor: theme.colors.surface},
            ]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
                Select Province
              </Text>
              <TouchableOpacity
                onPress={() => setShowStateModal(false)}
                style={styles.closeButton}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScrollView}>
              {states.map((state, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.modalItem,
                    {
                      backgroundColor:
                        personalData.province === state.name
                          ? theme.colors.primary
                          : 'transparent',
                    },
                  ]}
                  onPress={() => handleStateSelect(state)}>
                  <Text
                    style={[
                      styles.modalItemText,
                      {
                        color:
                          personalData.province === state.name
                            ? theme.colors.textInverse
                            : theme.colors.text,
                      },
                    ]}>
                    {state.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={new Date()}
        />
      )}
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
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
  },
  editButton: {
    marginLeft: 15,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileSection: {
    alignItems: 'center',
    borderRadius: 12,
    padding: 30,
    marginBottom: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 16,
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
  textArea: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    textAlignVertical: 'top',
    minHeight: 100,
  },
  displayField: {
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    minHeight: 48,
    justifyContent: 'center',
  },
  displayText: {
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  halfWidth: {
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 40,
  },
  cancelButton: {
    flex: 0.48,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    flex: 0.48,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    marginTop: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  uploadingImageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  uploadingText: {
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  dropdownButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownButtonText: {
    fontSize: 16,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '70%',
    borderRadius: 12,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 5,
  },
  modalScrollView: {
    maxHeight: 400,
  },
  modalItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 5,
  },
  modalItemText: {
    fontSize: 16,
  },
});

export default PersonalDetailsScreen;
