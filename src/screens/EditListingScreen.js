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
import Request from '../api/Request';

// URL validation function
const validateURL = (url, type = 'general') => {
  if (!url || url.trim() === '') return {isValid: true, message: ''};

  let urlToCheck = url.trim();

  // Add protocol if missing
  if (!urlToCheck.startsWith('http://') && !urlToCheck.startsWith('https://')) {
    urlToCheck = 'https://' + urlToCheck;
  }

  try {
    const urlObj = new URL(urlToCheck);

    // Specific validation for different platforms
    switch (type) {
      case 'linkedin':
        if (!urlObj.hostname.includes('linkedin.com')) {
          return {isValid: false, message: 'Please enter a valid LinkedIn URL'};
        }
        break;
      case 'facebook':
        if (!urlObj.hostname.includes('facebook.com')) {
          return {isValid: false, message: 'Please enter a valid Facebook URL'};
        }
        break;
      case 'instagram':
        if (!urlObj.hostname.includes('instagram.com')) {
          return {
            isValid: false,
            message: 'Please enter a valid Instagram URL',
          };
        }
        break;
      case 'website':
        // General website validation
        if (!urlObj.hostname.includes('.') || urlObj.hostname.length < 3) {
          return {isValid: false, message: 'Please enter a valid website URL'};
        }
        break;
      default:
        // General URL validation
        if (!urlObj.hostname.includes('.') || urlObj.hostname.length < 3) {
          return {isValid: false, message: 'Please enter a valid URL'};
        }
    }

    return {isValid: true, message: ''};
  } catch (error) {
    return {isValid: false, message: 'Please enter a valid URL'};
  }
};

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
    logoUrl: listing.logoUrl || '',
    address:
      typeof listing.address === 'string'
        ? listing.address
        : listing.address?.street || '',
    city:
      listing.city || listing.address?.suburb || listing.address?.city || '',
    postalCode: listing.postalCode || listing.address?.postcode || '',
    hours: listing.hours || {
      monday: {open: '', close: ''},
      tuesday: {open: '', close: ''},
      wednesday: {open: '', close: ''},
      thursday: {open: '', close: ''},
      friday: {open: '', close: ''},
      saturday: {open: '', close: ''},
      sunday: {open: '', close: ''},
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
  const [urlErrors, setUrlErrors] = useState({
    website: '',
    facebook: '',
    instagram: '',
    linkedin: '',
  });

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
    // Check if address is provided - handle both string and object formats
    const addressValue =
      typeof formData.address === 'string'
        ? formData.address.trim()
        : formData.address?.street || formData.address || '';

    if (!formData.name.trim() || !formData.phone.trim() || !addressValue) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields (Name, Phone, Address)',
      );
      return;
    }

    setIsLoading(true);

    try {
      // Get the business ID - handle both id and _id formats
      const businessId = listing.id || listing._id;

      if (!businessId) {
        throw new Error('Business ID not found');
      }

      // Format the data according to the API structure
      const updateData = {
        businessName: formData.name,
        abn: listing.abn || null,
        category: formData.category,
        subCategory: formData.subcategory,
        description: formData.description,
        establishedYear: listing.establishedYear || null,
        contactPerson: listing.contactPerson || '',
        phone: formData.phone,
        email: formData.email,
        website: formData.website,
        logoUrl: formData.logoUrl,
        alternateContacts: listing.alternateContacts || {
          phone: '',
          email: '',
        },
        address: {
          street:
            typeof formData.address === 'string'
              ? formData.address
              : formData.address?.street || '',
          suburb: formData.address?.suburb || formData.city || '',
          state: formData.address?.state || '',
          postcode: formData.address?.postcode || formData.postalCode || '',
        },
        location: listing.location || {
          type: 'Point',
          coordinates: [144.9631, -37.8136],
        },
        serviceAreas: listing.serviceAreas || [],
        hours: formData.hours,
        logoUrl: listing.logoUrl || '',
        gallery: listing.gallery || [],
        introVideo: listing.introVideo || '',
        socialLinks: listing.socialLinks || {
          facebook: '',
          instagram: '',
          linkedin: '',
          others: [],
        },
        keywords: listing.keywords || [],
        services: formData.services,
        paymentMethods: listing.paymentMethods || [],
        certifications: listing.certifications || [],
        promotions: listing.promotions || '',
      };

      console.log('Updating business with ID:', businessId);
      console.log('Update data:', updateData);

      const response = await Request.put(
        `businesses/${businessId}`,
        updateData,
      );

      if (response && (response.success || response.message)) {
        Alert.alert('Success!', 'Your listing has been updated successfully.', [
          {text: 'OK', onPress: () => navigation.goBack()},
        ]);
      } else {
        throw new Error('Failed to update listing');
      }
    } catch (error) {
      console.error('Error updating listing:', error);
      Alert.alert('Error', 'Failed to update listing. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleHoursEdit = day => {
    setSelectedDay(day);
    const dayHours = formData.hours[day];
    if (
      dayHours &&
      typeof dayHours === 'object' &&
      dayHours.open &&
      dayHours.close
    ) {
      setTempHours(`${dayHours.open} - ${dayHours.close}`);
    } else if (typeof dayHours === 'string') {
      setTempHours(dayHours);
    } else {
      setTempHours('');
    }
    setShowHoursModal(true);
  };

  const saveHours = () => {
    let formattedHours;

    // Check if tempHours contains a time range (e.g., "9:00 AM - 6:00 PM")
    if (tempHours.includes(' - ')) {
      const [open, close] = tempHours.split(' - ');
      formattedHours = {open: open.trim(), close: close.trim()};
    } else if (
      tempHours.toLowerCase() === 'closed' ||
      tempHours.trim() === ''
    ) {
      formattedHours = {open: '', close: ''};
    } else {
      // If it's a single time or other format, store as string
      formattedHours = tempHours;
    }

    setFormData(prev => ({
      ...prev,
      hours: {
        ...prev.hours,
        [selectedDay]: formattedHours,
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
              borderColor: urlErrors.website
                ? theme.colors.error
                : theme.colors.border,
            },
          ]}
          value={formData.website}
          onChangeText={text => {
            setFormData(prev => ({...prev, website: text}));
            const validation = validateURL(text, 'website');
            setUrlErrors(prev => ({...prev, website: validation.message}));
          }}
          placeholder="Enter website URL"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="url"
          autoCapitalize="none"
        />
        {urlErrors.website ? (
          <Text style={[styles.errorText, {color: theme.colors.error}]}>
            {urlErrors.website}
          </Text>
        ) : null}
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
          Logo URL (Optional)
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.background,
              color: theme.colors.text,
            },
          ]}
          value={formData.logoUrl}
          onChangeText={text => setFormData(prev => ({...prev, logoUrl: text}))}
          placeholder="https://example.com/logo.png"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="url"
          autoCapitalize="none"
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
              {(() => {
                const dayHours = formData.hours[day.key];
                if (
                  dayHours &&
                  typeof dayHours === 'object' &&
                  dayHours.open &&
                  dayHours.close
                ) {
                  return `${dayHours.open} - ${dayHours.close}`;
                } else if (typeof dayHours === 'string' && dayHours.trim()) {
                  return dayHours;
                } else {
                  return 'Closed';
                }
              })()}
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
  errorText: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default EditListingScreen;
