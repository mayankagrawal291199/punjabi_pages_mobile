import React, { useState, useRef, useEffect } from 'react';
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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';

const PersonalDetailsScreen = () => {
  const { theme, isDarkMode } = useTheme();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'user@punjabiPages.com',
    phone: '+1 234 567 8900',
    address: '123 Main Street',
    city: 'Toronto',
    province: 'Ontario',
    postalCode: 'M5V 3A8',
    dateOfBirth: '1990-01-01',
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    Alert.alert('Success', 'Personal details updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to original values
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
          Personal Details
        </Text>
        <TouchableOpacity 
          onPress={() => setIsEditing(!isEditing)} 
          style={styles.editButton}
        >
          <Icon 
            name={isEditing ? "close" : "edit"} 
            size={24} 
            color={theme.colors.textInverse} 
          />
        </TouchableOpacity>
      </LinearGradient>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Profile Avatar Section */}
          <View style={[styles.avatarSection, { backgroundColor: theme.colors.surface }]}>
            <LinearGradient
              colors={theme.colors.gradientAccent}
              style={styles.avatarContainer}>
              <Icon name="person" size={40} color={theme.colors.textInverse} />
            </LinearGradient>
            <TouchableOpacity style={styles.changePhotoButton}>
              <Text style={[styles.changePhotoText, { color: theme.colors.primary }]}>
                Change Photo
              </Text>
            </TouchableOpacity>
          </View>

          {/* Personal Information */}
          <View style={[styles.formContainer, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Personal Information
            </Text>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={[styles.label, { color: theme.colors.text }]}>
                  First Name
                </Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                    color: theme.colors.text,
                    borderColor: theme.colors.border 
                  }]}
                  value={formData.firstName}
                  onChangeText={(value) => handleInputChange('firstName', value)}
                  editable={isEditing}
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={[styles.label, { color: theme.colors.text }]}>
                  Last Name
                </Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                    color: theme.colors.text,
                    borderColor: theme.colors.border 
                  }]}
                  value={formData.lastName}
                  onChangeText={(value) => handleInputChange('lastName', value)}
                  editable={isEditing}
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.colors.text }]}>
                Email Address
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border 
                }]}
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                editable={isEditing}
                keyboardType="email-address"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.colors.text }]}>
                Phone Number
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border 
                }]}
                value={formData.phone}
                onChangeText={(value) => handleInputChange('phone', value)}
                editable={isEditing}
                keyboardType="phone-pad"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.colors.text }]}>
                Date of Birth
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border 
                }]}
                value={formData.dateOfBirth}
                onChangeText={(value) => handleInputChange('dateOfBirth', value)}
                editable={isEditing}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>
          </View>

          {/* Address Information */}
          <View style={[styles.formContainer, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Address Information
            </Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.colors.text }]}>
                Street Address
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border 
                }]}
                value={formData.address}
                onChangeText={(value) => handleInputChange('address', value)}
                editable={isEditing}
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={[styles.label, { color: theme.colors.text }]}>
                  City
                </Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                    color: theme.colors.text,
                    borderColor: theme.colors.border 
                  }]}
                  value={formData.city}
                  onChangeText={(value) => handleInputChange('city', value)}
                  editable={isEditing}
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={[styles.label, { color: theme.colors.text }]}>
                  Province
                </Text>
                <TextInput
                  style={[styles.input, { 
                    backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                    color: theme.colors.text,
                    borderColor: theme.colors.border 
                  }]}
                  value={formData.province}
                  onChangeText={(value) => handleInputChange('province', value)}
                  editable={isEditing}
                  placeholderTextColor={theme.colors.textSecondary}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.colors.text }]}>
                Postal Code
              </Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: isEditing ? theme.colors.background : theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border 
                }]}
                value={formData.postalCode}
                onChangeText={(value) => handleInputChange('postalCode', value)}
                editable={isEditing}
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            {isEditing && (
              <View style={styles.buttonRow}>
                <TouchableOpacity onPress={handleCancel} style={styles.cancelButton}>
                  <Text style={[styles.cancelButtonText, { color: theme.colors.textSecondary }]}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSave} activeOpacity={0.8}>
                  <LinearGradient colors={theme.colors.gradientPrimary} style={styles.saveButton}>
                    <Text style={[styles.saveButtonText, { color: theme.colors.textInverse }]}>
                      Save Changes
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            )}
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
    justifyContent: 'space-between',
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
    flex: 1,
  },
  editButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 30,
    borderRadius: 16,
    marginBottom: 20,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  changePhotoButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  changePhotoText: {
    fontSize: 16,
    fontWeight: '500',
  },
  formContainer: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  halfInput: {
    flex: 0.48,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    flex: 0.48,
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    flex: 0.48,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PersonalDetailsScreen; 