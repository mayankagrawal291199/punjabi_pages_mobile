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
  Modal,
  FlatList,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {SIZES} from '../constants/theme';

const EditListingScreen = ({navigation, route}) => {
  const {theme} = useTheme();
  const {listing} = route.params;

  const [formData, setFormData] = useState({
    name: listing.name,
    description: listing.description || '',
    category: listing.category || '',
    subcategory: listing.subcategory || '',
    phone: listing.phone || '',
    email: listing.email || '',
    website: listing.website || '',
    address: listing.address,
    city: listing.city || '',
    postalCode: listing.postalCode || '',
    hours: listing.hours || {
      monday: '',
      tuesday: '',
      wednesday: '',
      thursday: '',
      friday: '',
      saturday: '',
      sunday: '',
    },
    features: listing.features || [],
    services: listing.services || [],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showHoursModal, setShowHoursModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState('');
  const [tempHours, setTempHours] = useState('');
  const [showFeaturesModal, setShowFeaturesModal] = useState(false);
  const [newFeature, setNewFeature] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const availableFeatures = [
    'WiFi',
    'Parking',
    'Wheelchair Accessible',
    'Air Conditioning',
    'Credit Cards Accepted',
    'Delivery',
    'Takeout',
    'Outdoor Seating',
    'Live Music',
    'Private Events',
    'Catering',
    'Online Booking',
    'Gift Cards',
    'Loyalty Program',
    'Pet Friendly',
    'Family Friendly',
  ];

  const daysOfWeek = [
    {key: 'monday', label: 'Monday'},
    {key: 'tuesday', label: 'Tuesday'},
    {key: 'wednesday', label: 'Wednesday'},
    {key: 'thursday', label: 'Thursday'},
    {key: 'friday', label: 'Friday'},
    {key: 'saturday', label: 'Saturday'},
    {key: 'sunday', label: 'Sunday'},
  ];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSave = async () => {
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields (Name, Phone, Address)',
      );
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success!', 'Your listing has been updated successfully.', [
        {text: 'OK', onPress: () => navigation.goBack()},
      ]);
    }, 2000);
  };

  const handleHoursEdit = day => {
    setSelectedDay(day);
    setTempHours(formData.hours[day]);
    setShowHoursModal(true);
  };

  const saveHours = () => {
    setFormData(prev => ({
      ...prev,
      hours: {
        ...prev.hours,
        [selectedDay]: tempHours,
      },
    }));
    setShowHoursModal(false);
  };

  const addFeature = feature => {
    if (!formData.features.includes(feature)) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, feature],
      }));
    }
  };

  const removeFeature = feature => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature),
    }));
  };

  const renderHeader = () => (
    <Animated.View
      style={[
        styles.header,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color={theme.colors.text} />
      </TouchableOpacity>
      <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
        Edit Listing
      </Text>
      <TouchableOpacity
        style={[styles.saveButton, {backgroundColor: theme.colors.primary}]}
        onPress={handleSave}
        disabled={isLoading}>
        {isLoading ? (
          <Animated.View style={styles.loadingSpinner} />
        ) : (
          <Icon name="save" size={24} color="#FFFFFF" />
        )}
      </TouchableOpacity>
    </Animated.View>
  );

  const renderBasicInfo = () => (
    <Animated.View
      style={[
        styles.section,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
        Basic Information
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
          Business Name *
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
            },
          ]}
          value={formData.name}
          onChangeText={text => setFormData(prev => ({...prev, name: text}))}
          placeholder="Enter business name"
          placeholderTextColor={theme.colors.textSecondary}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
          Description
        </Text>
        <TextInput
          style={[
            styles.textArea,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
            },
          ]}
          value={formData.description}
          onChangeText={text =>
            setFormData(prev => ({...prev, description: text}))
          }
          placeholder="Describe your business"
          placeholderTextColor={theme.colors.textSecondary}
          multiline
          numberOfLines={4}
        />
      </View>

      <View style={styles.row}>
        <View style={[styles.inputGroup, {flex: 1, marginRight: 10}]}>
          <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
            Category
          </Text>
          <TouchableOpacity
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.background,
                justifyContent: 'center',
              },
            ]}>
            <Text style={[styles.inputText, {color: theme.colors.text}]}>
              {formData.category}
            </Text>
            <Icon
              name="arrow-drop-down"
              size={24}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <View style={[styles.inputGroup, {flex: 1, marginLeft: 10}]}>
          <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
            Subcategory
          </Text>
          <TouchableOpacity
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.background,
                justifyContent: 'center',
              },
            ]}>
            <Text style={[styles.inputText, {color: theme.colors.text}]}>
              {formData.subcategory || 'Select'}
            </Text>
            <Icon
              name="arrow-drop-down"
              size={24}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );

  const renderContactInfo = () => (
    <Animated.View
      style={[
        styles.section,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
        Contact Information
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
          Phone Number *
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
            },
          ]}
          value={formData.phone}
          onChangeText={text => setFormData(prev => ({...prev, phone: text}))}
          placeholder="Enter phone number"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
          Email Address
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
            },
          ]}
          value={formData.email}
          onChangeText={text => setFormData(prev => ({...prev, email: text}))}
          placeholder="Enter email address"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="email-address"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
          Website
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
            },
          ]}
          value={formData.website}
          onChangeText={text => setFormData(prev => ({...prev, website: text}))}
          placeholder="Enter website URL"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="url"
        />
      </View>
    </Animated.View>
  );

  const renderLocationInfo = () => (
    <Animated.View
      style={[
        styles.section,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
        Location
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
          Address *
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
            },
          ]}
          value={formData.address}
          onChangeText={text => setFormData(prev => ({...prev, address: text}))}
          placeholder="Enter street address"
          placeholderTextColor={theme.colors.textSecondary}
        />
      </View>

      <View style={styles.row}>
        <View style={[styles.inputGroup, {flex: 2, marginRight: 10}]}>
          <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
            City
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.background,
                color: theme.colors.text,
              },
            ]}
            value={formData.city}
            onChangeText={text => setFormData(prev => ({...prev, city: text}))}
            placeholder="Enter city"
            placeholderTextColor={theme.colors.textSecondary}
          />
        </View>

        <View style={[styles.inputGroup, {flex: 1, marginLeft: 10}]}>
          <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
            Postal Code
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.background,
                color: theme.colors.text,
              },
            ]}
            value={formData.postalCode}
            onChangeText={text =>
              setFormData(prev => ({...prev, postalCode: text}))
            }
            placeholder="Postal code"
            placeholderTextColor={theme.colors.textSecondary}
          />
        </View>
      </View>
    </Animated.View>
  );

  const renderBusinessHours = () => (
    <Animated.View
      style={[
        styles.section,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
        Business Hours
      </Text>

      {daysOfWeek.map(day => (
        <TouchableOpacity
          key={day.key}
          style={styles.hoursRow}
          onPress={() => handleHoursEdit(day.key)}>
          <Text style={[styles.dayLabel, {color: theme.colors.text}]}>
            {day.label}
          </Text>
          <View style={styles.hoursValue}>
            <Text
              style={[styles.hoursText, {color: theme.colors.textSecondary}]}>
              {formData.hours[day.key] || 'Closed'}
            </Text>
            <Icon name="edit" size={16} color={theme.colors.textSecondary} />
          </View>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );

  const renderFeatures = () => (
    <Animated.View
      style={[
        styles.section,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
          Features & Amenities
        </Text>
        <TouchableOpacity
          style={[styles.addButton, {backgroundColor: theme.colors.primary}]}
          onPress={() => setShowFeaturesModal(true)}>
          <Icon name="add" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.featuresContainer}>
        {formData.features.map((feature, index) => (
          <View
            key={index}
            style={[
              styles.featureChip,
              {backgroundColor: theme.colors.primaryLight},
            ]}>
            <Text style={[styles.featureText, {color: theme.colors.primary}]}>
              {feature}
            </Text>
            <TouchableOpacity onPress={() => removeFeature(feature)}>
              <Icon name="close" size={16} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </Animated.View>
  );

  const renderHoursModal = () => (
    <Modal
      visible={showHoursModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowHoursModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Edit {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)}{' '}
              Hours
            </Text>
            <TouchableOpacity onPress={() => setShowHoursModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalBody}>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.background,
                  color: theme.colors.text,
                },
              ]}
              value={tempHours}
              onChangeText={setTempHours}
              placeholder="e.g., 9:00 AM - 6:00 PM or Closed"
              placeholderTextColor={theme.colors.textSecondary}
            />

            <View style={styles.quickHours}>
              {[
                'Closed',
                '9:00 AM - 5:00 PM',
                '9:00 AM - 6:00 PM',
                '10:00 AM - 8:00 PM',
                '24 Hours',
              ].map(hours => (
                <TouchableOpacity
                  key={hours}
                  style={[
                    styles.quickHourButton,
                    {backgroundColor: theme.colors.background},
                  ]}
                  onPress={() => setTempHours(hours)}>
                  <Text
                    style={[styles.quickHourText, {color: theme.colors.text}]}>
                    {hours}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.modalActions}>
            <TouchableOpacity
              style={[
                styles.modalButton,
                {backgroundColor: theme.colors.border},
              ]}
              onPress={() => setShowHoursModal(false)}>
              <Text
                style={[styles.modalButtonText, {color: theme.colors.text}]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.modalButton,
                {backgroundColor: theme.colors.primary},
              ]}
              onPress={saveHours}>
              <Text
                style={[
                  styles.modalButtonText,
                  {color: theme.colors.textInverse},
                ]}>
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderFeaturesModal = () => (
    <Modal
      visible={showFeaturesModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFeaturesModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Add Features
            </Text>
            <TouchableOpacity onPress={() => setShowFeaturesModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={availableFeatures.filter(f => !formData.features.includes(f))}
            keyExtractor={item => item}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.featureOption}
                onPress={() => {
                  addFeature(item);
                  setShowFeaturesModal(false);
                }}>
                <Text
                  style={[
                    styles.featureOptionText,
                    {color: theme.colors.text},
                  ]}>
                  {item}
                </Text>
                <Icon name="add" size={20} color={theme.colors.primary} />
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={
          theme.colors.background === '#121212'
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.colors.primary}
      />

      {renderHeader()}

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        {renderBasicInfo()}
        {renderContactInfo()}
        {renderLocationInfo()}
        {renderBusinessHours()}
        {renderFeatures()}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {renderHoursModal()}
      {renderFeaturesModal()}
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
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  saveButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingSpinner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderTopColor: 'transparent',
  },
  content: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: {
    fontSize: 16,
    flex: 1,
  },
  textArea: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    textAlignVertical: 'top',
    minHeight: 100,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  dayLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  hoursValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hoursText: {
    fontSize: 14,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  featureText: {
    fontSize: 12,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  modalBody: {
    padding: 20,
  },
  quickHours: {
    marginTop: 16,
    gap: 8,
  },
  quickHourButton: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  quickHourText: {
    fontSize: 14,
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  featureOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  featureOptionText: {
    fontSize: 16,
    flex: 1,
  },
  bottomPadding: {
    height: 40,
  },
});

export default EditListingScreen;
