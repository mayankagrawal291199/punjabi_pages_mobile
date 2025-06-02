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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';

const PersonalDetailsScreen = ({navigation}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [personalData, setPersonalData] = useState({
    firstName: 'Rajdeep',
    lastName: 'Singh',
    email: 'rajdeep.singh@email.com',
    phone: '+1 (416) 555-0123',
    dateOfBirth: '1985-03-15',
    gender: 'Male',
    address: '123 Main Street',
    city: 'Toronto',
    province: 'Ontario',
    postalCode: 'M5V 3A8',
    country: 'Canada',
    occupation: 'Software Engineer',
    company: 'Tech Solutions Inc.',
    bio: 'Passionate about technology and community building. Love connecting with fellow Punjabi community members.',
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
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
    Alert.alert('Success', 'Personal details updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data if needed
  };

  const handleImageUpload = () => {
    Alert.alert(
      'Update Profile Picture',
      'Choose how you want to update your profile picture',
      [
        {text: 'Camera', onPress: () => console.log('Camera selected')},
        {text: 'Gallery', onPress: () => console.log('Gallery selected')},
        {text: 'Cancel', style: 'cancel'},
      ],
    );
  };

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
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Profile Picture Section */}
          <View
            style={[
              styles.profileSection,
              {backgroundColor: theme.colors.surface},
            ]}>
            <TouchableOpacity
              onPress={handleImageUpload}
              style={styles.profileImageContainer}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                }}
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
              <View style={[styles.halfWidth, {marginLeft: 10}]}>
                {renderField('Last Name', 'lastName', 'Enter last name')}
              </View>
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
            {renderField('Date of Birth', 'dateOfBirth', 'YYYY-MM-DD')}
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
                {renderField('City', 'city', 'Enter city')}
              </View>
              <View style={[styles.halfWidth, {marginLeft: 10}]}>
                {renderField('Province', 'province', 'Enter province')}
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
                onPress={handleCancel}>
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
                onPress={handleSave}>
                <Text
                  style={[
                    styles.saveButtonText,
                    {color: theme.colors.textInverse},
                  ]}>
                  Save Changes
                </Text>
              </TouchableOpacity>
            </View>
          )}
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
});

export default PersonalDetailsScreen;
