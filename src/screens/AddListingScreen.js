import React, {useState, useRef, useEffect} from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';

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
  Easing,
  Modal,
  FlatList,
  Image,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import Request from '../api/Request';
import {
  COLORS,
  SIZES,
  SHADOWS,
  ANIMATIONS,
  TYPESIZES,
} from '../constants/theme';
import apiConfigs from '../api/apiConfig';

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

// Business validation schema
const businessValidation = {
  create: {
    businessName: {
      required: true,
      trim: true,
      messages: {
        empty: 'Business name is required',
        required: 'Business name is required',
      },
    },
    abn: {
      required: false,
      allowNull: true,
    },
    category: {
      required: true,
      messages: {
        empty: 'Category is required',
        required: 'Category is required',
      },
    },
    subCategory: {
      required: false,
    },
    description: {
      required: false,
      trim: true,
    },
    establishedYear: {
      required: false,
      min: 1800,
      max: new Date().getFullYear(),
      messages: {
        min: 'Established year must be after 1800',
        max: 'Established year cannot be in the future',
        base: 'Established year must be a valid number',
      },
    },
    isFeature: {
      required: false,
      type: 'boolean',
    },
    // Contact Information
    contactPerson: {
      required: false,
    },
    phone: {
      required: true,
      messages: {
        empty: 'Phone number is required',
        required: 'Phone number is required',
      },
    },
    email: {
      required: true,
      email: true,
      messages: {
        email: 'Please enter a valid email address',
        empty: 'Email is required',
        required: 'Email is required',
      },
    },
    website: {
      required: false,
      uri: true,
      allowNull: true,
      allowEmpty: true,
      messages: {
        uri: 'Please enter a valid website URL',
      },
    },
    alternateContacts: {
      required: false,
      type: 'object',
      properties: {
        phone: {
          required: false,
          allowNull: true,
          allowEmpty: true,
        },
        email: {
          required: false,
          email: true,
          allowNull: true,
          allowEmpty: true,
          messages: {
            email: 'Please enter a valid alternate email address',
          },
        },
      },
    },
    // Location Details
    address: {
      required: false,
      type: 'object',
      properties: {
        street: {required: false},
        suburb: {required: false},
        city: {required: false},
        state: {required: false},
        postcode: {required: false},
      },
    },
    location: {
      required: false,
      type: 'object',
      properties: {
        type: {
          required: false,
          valid: ['Point'],
          default: 'Point',
        },
        coordinates: {
          required: false,
          type: 'array',
          length: 2,
          items: {type: 'number'},
        },
      },
    },
    serviceAreas: {
      required: false,
      type: 'array',
      items: {type: 'string'},
    },
    // Business Hours
    hours: {
      required: false,
      type: 'object',
      properties: {
        monday: {
          type: 'object',
          properties: {
            open: {required: false, allowNull: true, allowEmpty: true},
            close: {required: false, allowNull: true, allowEmpty: true},
          },
        },
        tuesday: {
          type: 'object',
          properties: {
            open: {required: false, allowNull: true, allowEmpty: true},
            close: {required: false, allowNull: true, allowEmpty: true},
          },
        },
        wednesday: {
          type: 'object',
          properties: {
            open: {required: false, allowNull: true, allowEmpty: true},
            close: {required: false, allowNull: true, allowEmpty: true},
          },
        },
        thursday: {
          type: 'object',
          properties: {
            open: {required: false, allowNull: true, allowEmpty: true},
            close: {required: false, allowNull: true, allowEmpty: true},
          },
        },
        friday: {
          type: 'object',
          properties: {
            open: {required: false, allowNull: true, allowEmpty: true},
            close: {required: false, allowNull: true, allowEmpty: true},
          },
        },
        saturday: {
          type: 'object',
          properties: {
            open: {required: false, allowNull: true, allowEmpty: true},
            close: {required: false, allowNull: true, allowEmpty: true},
          },
        },
        sunday: {
          type: 'object',
          properties: {
            open: {required: false, allowNull: true, allowEmpty: true},
            close: {required: false, allowNull: true, allowEmpty: true},
          },
        },
        publicHolidayNotes: {
          required: false,
          allowNull: true,
          allowEmpty: true,
        },
        is24x7: {
          required: false,
          type: 'boolean',
          allowNull: true,
          default: false,
        },
      },
    },
    // Media
    logoUrl: {
      required: false,
      uri: true,
      allowEmpty: true,
      allowNull: true,
      messages: {
        uri: 'Please provide a valid logo URL',
      },
    },
    gallery: {
      required: false,
      type: 'array',
      items: {
        uri: true,
        allowEmpty: true,
        allowNull: true,
        messages: {
          uri: 'Each gallery image must have a valid URL',
        },
      },
    },
    introVideo: {
      required: false,
      uri: true,
      allowEmpty: true,
      allowNull: true,
      messages: {
        uri: 'Please provide a valid intro video URL',
      },
    },
    // Social Media
    socialLinks: {
      required: false,
      type: 'object',
      properties: {
        facebook: {
          required: false,
          uri: true,
          allowEmpty: true,
          allowNull: true,
          messages: {
            uri: 'Please enter a valid Facebook profile link',
          },
        },
        instagram: {
          required: false,
          uri: true,
          allowEmpty: true,
          allowNull: true,
          messages: {
            uri: 'Please enter a valid Instagram profile link',
          },
        },
        linkedin: {
          required: false,
          uri: true,
          allowEmpty: true,
          allowNull: true,
          messages: {
            uri: 'Please enter a valid LinkedIn profile link',
          },
        },
        others: {
          required: false,
          type: 'array',
          items: {
            uri: true,
            allowEmpty: true,
            allowNull: true,
            messages: {
              uri: "Each 'other' social link must be a valid URL",
            },
          },
        },
      },
    },
    // Extras
    keywords: {
      required: false,
      type: 'array',
      items: {
        required: false,
        allowEmpty: true,
        allowNull: true,
      },
    },
    services: {
      required: false,
      type: 'array',
      items: {
        required: false,
        allowEmpty: true,
        allowNull: true,
      },
    },
    paymentMethods: {
      required: false,
      type: 'array',
      items: {
        required: false,
        allowEmpty: true,
        allowNull: true,
      },
    },
    certifications: {
      required: false,
      type: 'array',
      items: {
        required: false,
        allowEmpty: true,
        allowNull: true,
      },
    },
    promotions: {
      required: false,
      allowEmpty: true,
      allowNull: true,
    },
    status: {
      required: false,
      type: 'boolean',
      default: false,
    },
  },
};

// Validation function using the schema
const validateBusinessData = (data, schema) => {
  const errors = {};

  const validateField = (fieldName, value, rules) => {
    // Check if field is required
    if (
      rules.required &&
      (!value || (typeof value === 'string' && value.trim() === ''))
    ) {
      return (
        rules.messages?.required ||
        rules.messages?.empty ||
        `${fieldName} is required`
      );
    }

    // Skip validation if value is empty and field is not required
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return null;
    }

    // Email validation
    if (rules.email && typeof value === 'string') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return rules.messages?.email || 'Please enter a valid email address';
      }
    }

    // URI validation
    if (rules.uri && typeof value === 'string') {
      try {
        new URL(value);
      } catch {
        return rules.messages?.uri || 'Please enter a valid URL';
      }
    }

    // Number validation
    if (
      rules.type === 'number' ||
      rules.min !== undefined ||
      rules.max !== undefined
    ) {
      const numValue = Number(value);
      if (isNaN(numValue)) {
        return rules.messages?.base || 'Must be a valid number';
      }
      if (rules.min !== undefined && numValue < rules.min) {
        return rules.messages?.min || `Value must be at least ${rules.min}`;
      }
      if (rules.max !== undefined && numValue > rules.max) {
        return rules.messages?.max || `Value must be at most ${rules.max}`;
      }
    }

    // Array validation
    if (rules.type === 'array' && !Array.isArray(value)) {
      return 'Must be an array';
    }

    // Object validation
    if (rules.type === 'object' && typeof value !== 'object') {
      return 'Must be an object';
    }

    return null;
  };

  // Validate each field in the schema
  Object.keys(schema).forEach(fieldName => {
    const rules = schema[fieldName];
    const value = data[fieldName];

    if (rules.properties) {
      // Handle nested object validation
      if (value && typeof value === 'object') {
        Object.keys(rules.properties).forEach(subField => {
          const subRules = rules.properties[subField];
          const subValue = value[subField];
          const error = validateField(subField, subValue, subRules);
          if (error) {
            errors[`${fieldName}.${subField}`] = error;
          }
        });
      }
    } else if (rules.items) {
      // Handle array validation
      if (Array.isArray(value)) {
        value.forEach((item, index) => {
          const error = validateField(
            `${fieldName}[${index}]`,
            item,
            rules.items,
          );
          if (error) {
            errors[`${fieldName}[${index}]`] = error;
          }
        });
      }
    } else {
      // Handle simple field validation
      const error = validateField(fieldName, value, rules);
      if (error) {
        errors[fieldName] = error;
      }
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

const AddListingScreen = ({navigation, route}) => {
  const {theme} = useTheme();
  const {listing} = route.params || {};
  const isEditing = !!listing;

  const [selectedPlan, setSelectedPlan] = useState('featured');
  const [businessData, setBusinessData] = useState({
    name: listing?.businessName || listing?.name || '',
    category: listing?.category || '',
    subcategory: listing?.subCategory || listing?.subcategory || '',
    description: listing?.description || '',
    address: listing?.address?.street || listing?.address || '',
    phone: listing?.phone || '',
    email: listing?.email || '',
    website: listing?.website || '',
    images: [],
    abn: listing?.abn || '',
    establishedYear: listing?.establishedYear || 2024,
    contactPerson: listing?.contactPerson || '',
    alternateContacts: listing?.alternateContacts || {
      phone: '',
      email: '',
    },
    addressDetails: {
      street: listing?.address?.street || '',
      city: listing?.address?.suburb || listing?.address?.city || '',
      state: listing?.address?.state || '',
      postcode: listing?.address?.postcode || '',
    },
    location: listing?.location || {
      type: 'Point',
      coordinates: [144.9631, -37.8136],
    },
    serviceAreas: listing?.serviceAreas || [],
    hours: listing?.hours || {
      monday: {open: '', close: ''},
      tuesday: {open: '', close: ''},
      wednesday: {open: '', close: ''},
      thursday: {open: '', close: ''},
      friday: {open: '', close: ''},
      saturday: {open: '', close: ''},
      sunday: {open: '', close: ''},
      publicHolidayNotes: '',
      is24x7: false,
    },
    logoUrl: listing?.logoUrl || '',
    gallery: listing?.gallery || [],
    introVideo: listing?.introVideo || '',
    socialLinks: listing?.socialLinks || {
      facebook: '',
      instagram: '',
      linkedin: '',
      others: [],
    },
    keywords: listing?.keywords || [],
    services: listing?.services || [],
    paymentMethods: listing?.paymentMethods || [],
    certifications: listing?.certifications || [],
    promotions: listing?.promotions || '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showSubcategoryModal, setShowSubcategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [showHoursModal, setShowHoursModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState('');
  const [tempHours, setTempHours] = useState({open: '', close: ''});
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timePickerMode, setTimePickerMode] = useState('open');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [urlErrors, setUrlErrors] = useState({
    website: '',
    facebook: '',
    instagram: '',
    linkedin: '',
  });

  // API categories state
  const [apiCategories, setApiCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [categoriesError, setCategoriesError] = useState(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  const daysOfWeek = [
    {key: 'monday', label: 'Monday'},
    {key: 'tuesday', label: 'Tuesday'},
    {key: 'wednesday', label: 'Wednesday'},
    {key: 'thursday', label: 'Thursday'},
    {key: 'friday', label: 'Friday'},
    {key: 'saturday', label: 'Saturday'},
    {key: 'sunday', label: 'Sunday'},
  ];

  const listingPlans = [
    {
      id: 'basic',
      name: 'Basic Listing',
      price: 0,
      duration: 'Forever',
      features: [
        'Basic business information',
        'Contact details & phone',
        'Location on map',
        'Customer reviews',
        'Business hours',
        'Basic search visibility',
      ],
      color: [theme.colors.textSecondary, theme.colors.textTertiary],
      badge: 'FREE',
    },
  ];

  useEffect(() => {
    const entranceAnimation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]);

    entranceAnimation.start();

    // Fetch categories from API
    fetchCategories();
  }, []);

  const handlePayment = async () => {
    if (!businessData.name || !businessData.category || !businessData.address) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields (Name, Category, Address)',
      );
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(async () => {
      setIsProcessing(false);

      if (selectedPlan !== 'basic') {
        // Create business after successful payment
        await createBusiness();

        Alert.alert(
          '🎉 Payment Successful!',
          `Your ${
            listingPlans.find(p => p.id === selectedPlan)?.name
          } subscription is now active!
          
Your business listing will be reviewed and published within 2-4 hours.

Thank you for joining Punjabi Pages community.`,
          [{text: 'OK', onPress: () => navigation.navigate('BusinessListing')}],
        );
      } else {
        // For basic plan, just create the business
        await createBusiness();
      }
    }, 2000);
  };

  const createBusiness = async () => {
    try {
      setIsProcessing(true);
      console.log('Creating business with data:', businessData);

      // Prepare the business data for API with proper structure
      const businessPayload = {
        businessName: businessData.name || '',
        abn: businessData.abn || null,
        category: businessData.category || '',
        subCategory: businessData.subcategory || '',
        description: businessData.description || '',
        establishedYear: businessData.establishedYear || 2024,
        contactPerson: businessData.contactPerson || '',
        phone: businessData.phone || '',
        email: businessData.email || '',
        website: businessData.website || '',
        alternateContacts: {
          phone: businessData.alternateContacts?.phone || '',
          email: businessData.alternateContacts?.email || '',
        },
        address: {
          street:
            businessData.addressDetails?.street || businessData.address || '',
          suburb: businessData.addressDetails?.city || '',
          state: businessData.addressDetails?.state || '',
          postcode: businessData.addressDetails?.postcode || '',
        },
        location: {
          type: businessData.location?.type || 'Point',
          coordinates:
            businessData.location?.coordinates?.length === 2 &&
            !isNaN(businessData.location.coordinates[0]) &&
            !isNaN(businessData.location.coordinates[1])
              ? businessData.location.coordinates
              : [144.9631, -37.8136],
        },
        serviceAreas:
          Array.isArray(businessData.serviceAreas) &&
          businessData.serviceAreas.length
            ? businessData.serviceAreas
            : [],
        hours: {
          monday:
            businessData.hours?.monday?.open && businessData.hours.monday.close
              ? businessData.hours.monday
              : {open: '09:00', close: '21:00'},
          tuesday:
            businessData.hours?.tuesday?.open &&
            businessData.hours.tuesday.close
              ? businessData.hours.tuesday
              : {open: '09:00', close: '21:00'},
          wednesday:
            businessData.hours?.wednesday?.open &&
            businessData.hours.wednesday.close
              ? businessData.hours.wednesday
              : {open: '09:00', close: '21:00'},
          thursday:
            businessData.hours?.thursday?.open &&
            businessData.hours.thursday.close
              ? businessData.hours.thursday
              : {open: '09:00', close: '21:00'},
          friday:
            businessData.hours?.friday?.open && businessData.hours.friday.close
              ? businessData.hours.friday
              : {open: '09:00', close: '22:00'},
          saturday:
            businessData.hours?.saturday?.open &&
            businessData.hours.saturday.close
              ? businessData.hours.saturday
              : {open: '10:00', close: '22:00'},
          sunday:
            businessData.hours?.sunday?.open && businessData.hours.sunday.close
              ? businessData.hours.sunday
              : {open: '10:00', close: '20:00'},
          publicHolidayNotes:
            businessData.hours?.publicHolidayNotes ||
            'Closed on public holidays',
          is24x7: businessData.hours?.is24x7 ?? false,
        },
        logoUrl: businessData.logoUrl || '',
        gallery:
          Array.isArray(businessData.gallery) && businessData.gallery.length
            ? businessData.gallery
            : [],
        introVideo: businessData.introVideo || '',
        socialLinks: {
          facebook: businessData.socialLinks?.facebook || '',
          instagram: businessData.socialLinks?.instagram || '',
          linkedin: businessData.socialLinks?.linkedin || '',
          others: businessData.socialLinks?.others || [],
        },
        keywords:
          Array.isArray(businessData.keywords) && businessData.keywords.length
            ? businessData.keywords
            : [],
        services:
          Array.isArray(businessData.services) && businessData.services.length
            ? businessData.services
            : [],
        paymentMethods:
          Array.isArray(businessData.paymentMethods) &&
          businessData.paymentMethods.length
            ? businessData.paymentMethods
            : [],
        certifications:
          Array.isArray(businessData.certifications) &&
          businessData.certifications.length
            ? businessData.certifications
            : [],
        promotions: businessData.promotions || '',
      };

      // Validate business data using schema
      const validation = validateBusinessData(
        businessPayload,
        businessValidation.create,
      );

      if (!validation.isValid) {
        console.log('Validation errors:', validation.errors);

        // Show first validation error
        const firstError = Object.values(validation.errors)[0];
        Alert.alert('Validation Error', firstError, [{text: 'OK'}]);
        return;
      }

      console.log(' businessData.hours?.monday', businessData.hours?.monday);
      console.log('Submitting business data:', businessPayload);

      let response;
      if (isEditing) {
        // Editing existing business
        const businessId = listing._id || listing.id;
        if (!businessId) {
          throw new Error('Business ID not found for editing');
        }
        response = await Request.PATCH(
          `businesses/${businessId}`,
          businessPayload,
        );
        console.log('Edit API response:', response);
      } else {
        // Creating new business
        response = await Request.post('businesses/', businessPayload);
        console.log('Create API response:', response);
      }
      if (response && response.error) {
        // Handle API error response with multiple validation errors
        let errorMessage =
          response.message || 'Failed to process request. Please try again.';

        // If there are multiple error messages from backend validation
        if (
          response.messages &&
          Array.isArray(response.messages) &&
          response.messages.length > 0
        ) {
          errorMessage = response.messages.join('\n');
        }

        Alert.alert('Error', errorMessage);
        return;
      }

      if (
        response.success ||
        response.message == 'Business created successfully' ||
        response.message == 'Business updated successfully'
      ) {
        const successMessage = isEditing
          ? 'Business updated successfully!'
          : 'Business created successfully!';
        Alert.alert('Success', successMessage, [
          {
            text: 'OK',
            onPress: () => {
              navigation.goBack();
              // navigation.navigate('Home');
            },
          },
        ]);
        console.log(
          isEditing ? 'Business updated:' : 'Business created:',
          response.data,
        );
      } else {
        console.log('Error', response);

        Alert.alert(
          'Error',
          response ||
            response.message ||
            `Failed to ${isEditing ? 'update' : 'create'} business`,
        );
      }
    } catch (error) {
      console.error('Create business error:', error);
      Alert.alert('Error', 'Failed to create business. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFreeListing = () => {
    if (!businessData.name || !businessData.category || !businessData.address) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields (Name, Category, Address)',
      );
      return;
    }

    // Create business with proper payload structure
    createBusiness();
  };

  const handleCategorySelect = category => {
    setSelectedCategory(category);
    setBusinessData(prev => ({
      ...prev,
      category: category.name,
      subcategory: '',
    }));
    setSelectedSubcategory(null);
    setShowCategoryModal(false);
  };

  const handleSubcategorySelect = subcategory => {
    setSelectedSubcategory(subcategory);
    setBusinessData(prev => ({...prev, subcategory: subcategory.name}));
    setShowSubcategoryModal(false);
  };

  const handleImageUpload = () => {
    Alert.alert(
      'Add Photos',
      'Choose how you want to add photos to your business listing',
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
        maxWidth: 1024,
        maxHeight: 1024,
        includeBase64: false,
        allowsEditing: true,
        aspect: [4, 3],
      };

      let result;
      if (source === 'camera') {
        result = await launchCamera(options);
      } else {
        result = await launchImageLibrary(options);
      }

      if (result.assets && result.assets.length > 0) {
        await uploadImage(result.assets[0]);
      }
    } catch (error) {
      console.error('Error selecting image:', error);
      Alert.alert('Error', 'Failed to select image. Please try again.');
    }
  };

  const uploadImage = async imageAsset => {
    try {
      setIsProcessing(true);

      const formData = new FormData();
      formData.append('files', {
        uri: imageAsset.uri,
        type: imageAsset.type || 'image/jpeg',
        name: imageAsset.fileName || 'business_image.jpg',
      });

      console.log('Uploading business image to API...', formData);
      const response = await Request.post('upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('Upload response:', response);
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Login failed. Please try again.',
        );
        return;
      }

      if (response && response.urls && response.urls.length > 0) {
        const imageUrl = response.urls[0];
        setBusinessData(prev => ({
          ...prev,
          gallery: [...prev.gallery, imageUrl],
        }));
        Alert.alert('Success', 'Image uploaded successfully!');
      } else {
        throw new Error(response?.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      Alert.alert('Error', 'Failed to upload image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Function to handle logo upload specifically
  const handleLogoUpload = () => {
    Alert.alert('Add Logo', 'Choose how you want to add your business logo', [
      {text: 'Camera', onPress: () => selectLogoImage('camera')},
      {text: 'Gallery', onPress: () => selectLogoImage('gallery')},
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  // Function to select logo image from camera or gallery
  const selectLogoImage = async source => {
    try {
      const options = {
        mediaType: 'photo',
        quality: 0.8,
        maxWidth: 512,
        maxHeight: 512,
        includeBase64: false,
        allowsEditing: true,
        aspect: [1, 1], // Square aspect ratio for logo
      };

      let result;
      if (source === 'camera') {
        result = await launchCamera(options);
      } else {
        result = await launchImageLibrary(options);
      }

      if (result.assets && result.assets.length > 0) {
        await uploadLogoImage(result.assets[0]);
      }
    } catch (error) {
      console.error('Error selecting logo image:', error);
      Alert.alert('Error', 'Failed to select logo image. Please try again.');
    }
  };

  // Function to upload logo image to AWS
  const uploadLogoImage = async imageAsset => {
    try {
      setIsProcessing(true);

      const formData = new FormData();
      formData.append('files', {
        uri: imageAsset.uri,
        type: imageAsset.type || 'image/jpeg',
        name: imageAsset.fileName || 'business_logo.jpg',
      });

      console.log('Uploading logo image to API...', formData);
      const response = await Request.post('upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('Logo upload response:', response);
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Login failed. Please try again.',
        );
        return;
      }

      if (response && response.urls && response.urls.length > 0) {
        const logoUrl = response.urls[0];
        setBusinessData(prev => ({
          ...prev,
          logoUrl: logoUrl,
        }));
        Alert.alert('Success', 'Logo uploaded successfully!');
      } else {
        throw new Error(response?.message || 'Logo upload failed');
      }
    } catch (error) {
      console.error('Error uploading logo image:', error);
      Alert.alert('Error', 'Failed to upload logo image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Function to fetch categories from API
  const fetchCategories = async () => {
    try {
      setIsLoadingCategories(true);
      setCategoriesError(null);
      const response = await Request.get('businesses/categories');

      if (
        response &&
        response.success &&
        response.data &&
        response.data.categories
      ) {
        // Transform API data to match the expected format
        const transformedCategories = response.data.categories.map(
          (cat, index) => ({
            id: (index + 1).toString(),
            name: cat.category,
            icon: getCategoryIcon(cat.category),
            color: getCategoryColor(index),
            description: getCategoryDescription(cat.category),
            subcategories: cat.subcategories.map((sub, subIndex) => ({
              id: `${index + 1}-${subIndex + 1}`,
              name: sub,
            })),
          }),
        );

        setApiCategories(transformedCategories);
      } else {
        console.error('Invalid API response format:', response);
        setCategoriesError('Invalid response format from server');
        setApiCategories([]);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategoriesError(
        'Failed to load categories. Please check your internet connection.',
      );
      setApiCategories([]);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  // Helper function to get category icon based on category name
  const getCategoryIcon = categoryName => {
    const iconMap = {
      'Food & Dining': 'restaurant',
      'Home & Trades': 'home',
      'Health & Wellness': 'local-hospital',
      'Shops & Groceries': 'shopping-cart',
      'Education & Coaching': 'school',
      'Faith & Culture': 'account-balance',
      'Media & Events': 'celebration',
      'Auto Services': 'directions-car',
      'Finance & Legal': 'business-center',
      'Real Estate': 'home-work',
    };
    return iconMap[categoryName] || 'business';
  };

  // Helper function to get category color based on index
  const getCategoryColor = index => {
    const colors = [
      COLORS.primary,
      COLORS.secondary,
      COLORS.primary,
      COLORS.secondary,
      COLORS.primary,
      COLORS.secondary,
      COLORS.primary,
      COLORS.secondary,
      COLORS.primary,
      COLORS.secondary,
    ];
    return colors[index % colors.length];
  };

  // Helper function to get category description
  const getCategoryDescription = categoryName => {
    const descriptionMap = {
      'Food & Dining': 'Restaurants, cafes, and food services',
      'Home & Trades': 'Home improvement and trade services',
      'Health & Wellness': 'Medical, dental, and wellness services',
      'Shops & Groceries': 'Retail stores and grocery shops',
      'Education & Coaching': 'Educational and training services',
      'Faith & Culture': 'Religious and cultural institutions',
      'Media & Events': 'Photography, events, and media services',
      'Auto Services': 'Automotive and vehicle services',
      'Finance & Legal': 'Financial and legal services',
      'Real Estate': 'Property and real estate services',
    };
    return (
      descriptionMap[categoryName] || 'Professional services and solutions'
    );
  };

  const handleHoursEdit = day => {
    setSelectedDay(day);
    const dayHours = businessData.hours[day];
    setTempHours(dayHours || {open: '', close: ''});
    setShowHoursModal(true);
  };

  const handleTimeChange = (event, selectedTime) => {
    if (selectedTime) {
      setCurrentTime(selectedTime);
    }
  };

  const saveTime = () => {
    const timeString = currentTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    setBusinessData(prev => ({
      ...prev,
      hours: {
        ...prev.hours,
        [selectedDay]: {
          ...prev.hours[selectedDay],
          [timePickerMode]: timeString,
        },
      },
    }));

    setShowTimePicker(false);
  };

  const saveHours = () => {
    setBusinessData(prev => ({
      ...prev,
      hours: {
        ...prev.hours,
        [selectedDay]: tempHours,
      },
    }));
    setShowHoursModal(false);
  };

  const cancelHours = () => {
    setShowHoursModal(false);
    setTempHours({open: '', close: ''});
    setShowTimePicker(false);
  };

  const formatTime = time => {
    if (!time) return 'Closed';
    return time;
  };

  const renderPlanCard = plan => {
    const isSelected = selectedPlan === plan.id;
    const cardScale = useRef(new Animated.Value(1)).current;

    const handlePlanPress = () => {
      setSelectedPlan(plan.id);

      Animated.sequence([
        Animated.timing(cardScale, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.spring(cardScale, {
          toValue: 1,
          tension: 300,
          friction: 10,
          useNativeDriver: true,
        }),
      ]).start();
    };

    return (
      <Animated.View
        key={plan.id}
        style={[
          styles.planCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: isSelected
              ? theme.colors.primary
              : theme.colors.border,
            borderWidth: isSelected ? 2 : 1,
            transform: [{scale: cardScale}],
          },
        ]}>
        <TouchableOpacity
          onPress={handlePlanPress}
          style={styles.planCardContent}>
          {(plan.popular || plan.recommended) && (
            <View
              style={[
                styles.planBadge,
                {backgroundColor: theme.colors.primary},
              ]}>
              <Text style={styles.planBadgeText}>{plan.badge}</Text>
            </View>
          )}

          <LinearGradient
            colors={
              Array.isArray(plan.color) ? plan.color : [plan.color, plan.color]
            }
            style={styles.planHeader}>
            <Text style={styles.planName}>{plan.name}</Text>
            <View style={styles.planPricing}>
              {plan.originalPrice && (
                <Text style={styles.originalPrice}>${plan.originalPrice}</Text>
              )}
              <Text style={styles.planPrice}>
                {plan.price === 0 ? 'FREE' : `$${plan.price}`}
              </Text>
              {plan.price > 0 && (
                <Text style={styles.planDuration}>/{plan.duration}</Text>
              )}
            </View>
            {plan.savings && (
              <Text style={styles.planSavings}>{plan.savings}</Text>
            )}
          </LinearGradient>

          <View style={styles.planFeatures}>
            {plan.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Icon
                  name="check-circle"
                  size={16}
                  color={theme.colors.success}
                />
                <Text style={[styles.featureText, {color: theme.colors.text}]}>
                  {feature}
                </Text>
              </View>
            ))}
          </View>

          {isSelected && (
            <View
              style={[
                styles.selectedIndicator,
                {backgroundColor: theme.colors.primary},
              ]}>
              <Icon name="check" size={20} color="#FFFFFF" />
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderCategoryModal = () => (
    <Modal
      visible={showCategoryModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowCategoryModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Select Category
            </Text>
            <TouchableOpacity onPress={() => setShowCategoryModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={apiCategories}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <TouchableOpacity
                style={[
                  styles.categoryItem,
                  {borderBottomColor: theme.colors.border},
                ]}
                onPress={() => handleCategorySelect(item)}>
                <Icon name={item.icon} size={24} color={theme.colors.primary} />
                <Text style={[styles.categoryText, {color: theme.colors.text}]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
              <View style={styles.emptyStateContainer}>
                {isLoadingCategories ? (
                  <ActivityIndicator
                    size="large"
                    color={theme.colors.primary}
                  />
                ) : categoriesError ? (
                  <View style={styles.errorContainer}>
                    <Text
                      style={[styles.errorText, {color: theme.colors.error}]}>
                      {categoriesError}
                    </Text>
                    <TouchableOpacity
                      style={[
                        styles.retryButton,
                        {backgroundColor: theme.colors.primary},
                      ]}
                      onPress={fetchCategories}>
                      <Text
                        style={[styles.retryButtonText, {color: '#FFFFFF'}]}>
                        Retry
                      </Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.emptyStateText,
                      {color: theme.colors.textSecondary},
                    ]}>
                    No categories available
                  </Text>
                )}
              </View>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  const renderSubcategoryModal = () => (
    <Modal
      visible={showSubcategoryModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowSubcategoryModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Select Subcategory
            </Text>
            <TouchableOpacity onPress={() => setShowSubcategoryModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={selectedCategory ? selectedCategory.subcategories || [] : []}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <TouchableOpacity
                style={[
                  styles.categoryItem,
                  {borderBottomColor: theme.colors.border},
                ]}
                onPress={() => handleSubcategorySelect(item)}>
                <Text style={[styles.categoryText, {color: theme.colors.text}]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
              <View style={styles.emptyStateContainer}>
                <Text
                  style={[
                    styles.emptyStateText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  No subcategories available for this category
                </Text>
              </View>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  const renderHoursModal = () => (
    <Modal
      visible={showHoursModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => {
        setShowHoursModal(false);
        setShowTimePicker(false);
      }}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Set Hours for{' '}
              {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)}
            </Text>
            <TouchableOpacity onPress={() => setShowHoursModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalBody}>
            <View style={styles.timeInputContainer}>
              <View style={styles.timeInput}>
                <Text style={[styles.timeLabel, {color: theme.colors.text}]}>
                  Open Time
                </Text>
                <View style={styles.timeInputRow}>
                  <TextInput
                    style={[
                      styles.timeTextInput,
                      {
                        backgroundColor: theme.colors.background,
                        borderColor: theme.colors.border,
                        color: theme.colors.text,
                      },
                    ]}
                    value={tempHours.open || ''}
                    placeholder="Set Time"
                    placeholderTextColor={theme.colors.textSecondary}
                    editable={false}
                    onPressIn={() => {
                      console.log('Opening time picker for open time');
                      setTimePickerMode('open');
                      setCurrentTime(new Date());
                      setShowTimePicker(true);
                    }}
                  />
                  {/* <TouchableOpacity
                    style={styles.timePickerIcon}
                    onPress={() => {
                      console.log('Opening time picker for open time');
                      setTimePickerMode('open');
                      setCurrentTime(new Date());
                      setShowTimePicker(true);
                    }}>
                    <Icon
                      name="access-time"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </TouchableOpacity> */}
                </View>
              </View>

              <View style={styles.timeInput}>
                <Text style={[styles.timeLabel, {color: theme.colors.text}]}>
                  Close Time
                </Text>
                <View style={styles.timeInputRow}>
                  <TextInput
                    style={[
                      styles.timeTextInput,
                      {
                        backgroundColor: theme.colors.background,
                        borderColor: theme.colors.border,
                        color: theme.colors.text,
                      },
                    ]}
                    value={tempHours.close || ''}
                    placeholder="Set Time"
                    placeholderTextColor={theme.colors.textSecondary}
                    editable={false}
                    onPressIn={() => {
                      console.log('Opening time picker for close time');
                      setTimePickerMode('close');
                      setCurrentTime(new Date());
                      setShowTimePicker(true);
                    }}
                  />
                  <TouchableOpacity
                    style={styles.timePickerIcon}
                    onPress={() => {
                      console.log('Opening time picker for close time');
                      setTimePickerMode('close');
                      setCurrentTime(new Date());
                      setShowTimePicker(true);
                    }}>
                    <Icon
                      name="access-time"
                      size={20}
                      color={theme.colors.primary}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  {backgroundColor: theme.colors.border},
                ]}
                onPress={cancelHours}>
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
                <Text style={[styles.modalButtonText, {color: '#FFFFFF'}]}>
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );

  // Time Picker Modal
  const renderTimePickerModal = () => (
    <Modal
      visible={showTimePicker}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowTimePicker(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Set {timePickerMode === 'open' ? 'Opening' : 'Closing'} Time for{' '}
              {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)}
            </Text>
            <TouchableOpacity onPress={() => setShowTimePicker(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalBody}>
            <View style={styles.timePickerWrapper}>
              <DateTimePicker
                value={currentTime}
                mode="time"
                is24Hour={true}
                display="spinner"
                onChange={handleTimeChange}
                style={styles.timePicker}
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  {backgroundColor: theme.colors.border},
                ]}
                onPress={() => setShowTimePicker(false)}>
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
                onPress={saveTime}>
                <Text style={[styles.modalButtonText, {color: '#FFF'}]}>
                  Save Time
                </Text>
              </TouchableOpacity>
            </View>
          </View>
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

      {/* Header */}
      <View style={[styles.header, {backgroundColor: theme.colors.surface}]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
          {isEditing ? 'Edit Listing' : 'Add Your Business'}
        </Text>
        <View style={styles.headerRight} />
      </View>

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{translateY: slideAnim}, {scale: scaleAnim}],
          },
        ]}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Business Information Section */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Business Information
            </Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Business Name *
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter your business name"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.name}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, name: text}))
                }
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Category *
              </Text>
              <TouchableOpacity
                style={[
                  styles.selectInput,
                  {
                    backgroundColor: theme.colors.background,
                    borderColor: theme.colors.border,
                  },
                ]}
                onPress={() => setShowCategoryModal(true)}
                disabled={isLoadingCategories || categoriesError}>
                {isLoadingCategories ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator
                      size="small"
                      color={theme.colors.primary}
                    />
                    <Text
                      style={[
                        styles.loadingText,
                        {color: theme.colors.textSecondary},
                      ]}>
                      Loading categories...
                    </Text>
                  </View>
                ) : categoriesError ? (
                  <View style={styles.loadingContainer}>
                    <Icon name="error" size={20} color={theme.colors.error} />
                    <Text
                      style={[styles.loadingText, {color: theme.colors.error}]}>
                      Failed to load
                    </Text>
                  </View>
                ) : (
                  <>
                    <Text
                      style={[
                        styles.selectText,
                        {
                          color: businessData.category
                            ? theme.colors.text
                            : theme.colors.textSecondary,
                        },
                      ]}>
                      {businessData.category || 'Select a category'}
                    </Text>
                    <Icon
                      name="keyboard-arrow-down"
                      size={24}
                      color={theme.colors.textSecondary}
                    />
                  </>
                )}
              </TouchableOpacity>
            </View>

            {businessData.category && (
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  Subcategory
                </Text>
                <TouchableOpacity
                  style={[
                    styles.selectInput,
                    {
                      backgroundColor: theme.colors.background,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  onPress={() => setShowSubcategoryModal(true)}>
                  <Text
                    style={[
                      styles.selectText,
                      {
                        color: businessData.subcategory
                          ? theme.colors.text
                          : theme.colors.textSecondary,
                      },
                    ]}>
                    {businessData.subcategory || 'Select a subcategory'}
                  </Text>
                  <Icon
                    name="keyboard-arrow-down"
                    size={24}
                    color={theme.colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Description
              </Text>
              <TextInput
                style={[
                  styles.textAreaInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Describe your business, services, and what makes you special..."
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.description}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, description: text}))
                }
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Address *
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter your business address"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.address}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, address: text}))
                }
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Phone Number
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter your phone number"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.phone}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, phone: text}))
                }
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Email
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter your email address"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.email}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, email: text}))
                }
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Website
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    // borderColor: urlErrors.website
                    //   ? theme.colors.error
                    //   : theme.colors.border,
                  },
                ]}
                placeholder="Enter your website URL"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.website}
                onChangeText={text => {
                  setBusinessData(prev => ({...prev, website: text}));
                  // const validation = validateURL(text, 'website');
                  // setUrlErrors(prev => ({
                  //   ...prev,
                  //   website: validation.message,
                  // }));
                }}
                keyboardType="url"
                autoCapitalize="none"
              />
              {/* {urlErrors.website ? (
                <Text style={[styles.errorText, {color: theme.colors.error}]}>
                  {urlErrors.website}
                </Text>
              ) : null} */}
            </View>

            {/* Logo URL */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Logo (Optional)
              </Text>

              {/* Logo Preview */}
              {businessData.logoUrl ? (
                <View style={styles.logoPreviewContainer}>
                  <Image
                    source={{uri: businessData.logoUrl}}
                    style={styles.logoPreview}
                    resizeMode="contain"
                  />
                  <TouchableOpacity
                    style={styles.removeLogoButton}
                    onPress={() =>
                      setBusinessData(prev => ({...prev, logoUrl: ''}))
                    }>
                    <Icon name="close" size={20} color={theme.colors.error} />
                  </TouchableOpacity>
                </View>
              ) : null}

              {/* Logo Upload Options */}
              <View style={styles.logoUploadContainer}>
                <TouchableOpacity
                  style={[
                    styles.logoUploadButton,
                    {borderColor: theme.colors.border},
                  ]}
                  onPress={handleLogoUpload}>
                  <Icon
                    name="add-photo-alternate"
                    size={24}
                    color={theme.colors.primary}
                  />
                  <Text
                    style={[
                      styles.logoUploadText,
                      {color: theme.colors.primary},
                    ]}>
                    {businessData.logoUrl ? 'Change Logo' : 'Upload Logo'}
                  </Text>
                </TouchableOpacity>

                <Text
                  style={[styles.orText, {color: theme.colors.textSecondary}]}>
                  OR
                </Text>

                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  placeholder="Enter logo URL manually"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.logoUrl}
                  onChangeText={text => {
                    setBusinessData(prev => ({...prev, logoUrl: text}));
                    const validation = validateURL(text, 'website');
                    setUrlErrors(prev => ({
                      ...prev,
                      logoUrl: validation.message,
                    }));
                  }}
                  keyboardType="url"
                  autoCapitalize="none"
                />
              </View>

              {urlErrors.logoUrl ? (
                <Text style={[styles.errorText, {color: theme.colors.error}]}>
                  {urlErrors.logoUrl}
                </Text>
              ) : null}
            </View>

            {/* ABN */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                ABN (Optional)
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter your ABN"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.abn}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, abn: text}))
                }
                keyboardType="numeric"
              />
            </View>

            {/* Established Year */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Established Year
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="e.g., 2015"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.establishedYear.toString()}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    establishedYear: parseInt(text) || 2024,
                  }))
                }
                keyboardType="numeric"
              />
            </View>

            {/* Contact Person */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Contact Person
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter contact person name"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.contactPerson}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, contactPerson: text}))
                }
              />
            </View>

            {/* Alternate Contacts */}
            <View style={styles.rowInputs}>
              <View style={[styles.inputGroup, {flex: 1, marginRight: 10}]}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  Alternate Phone
                </Text>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  placeholder="Alternate phone"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.alternateContacts.phone}
                  onChangeText={text =>
                    setBusinessData(prev => ({
                      ...prev,
                      alternateContacts: {
                        ...prev.alternateContacts,
                        phone: text,
                      },
                    }))
                  }
                  keyboardType="phone-pad"
                />
              </View>

              <View style={[styles.inputGroup, {flex: 1, marginLeft: 10}]}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  Alternate Email
                </Text>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  placeholder="Alternate email"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.alternateContacts.email}
                  onChangeText={text =>
                    setBusinessData(prev => ({
                      ...prev,
                      alternateContacts: {
                        ...prev.alternateContacts,
                        email: text,
                      },
                    }))
                  }
                  keyboardType="email-address"
                />
              </View>
            </View>

            {/* Address Details */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Street Address
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter street address"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.addressDetails.street}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    addressDetails: {...prev.addressDetails, street: text},
                  }))
                }
              />
            </View>

            <View style={styles.rowInputs}>
              <View style={[styles.inputGroup, {flex: 1, marginRight: 10}]}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  City
                </Text>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  placeholder="Enter city"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.addressDetails.city}
                  onChangeText={text =>
                    setBusinessData(prev => ({
                      ...prev,
                      addressDetails: {...prev.addressDetails, city: text},
                    }))
                  }
                />
              </View>

              <View style={[styles.inputGroup, {flex: 1, marginLeft: 10}]}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  State
                </Text>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  placeholder="Enter state"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.addressDetails.state}
                  onChangeText={text =>
                    setBusinessData(prev => ({
                      ...prev,
                      addressDetails: {...prev.addressDetails, state: text},
                    }))
                  }
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Postcode
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter postcode"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.addressDetails.postcode}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    addressDetails: {...prev.addressDetails, postcode: text},
                  }))
                }
                keyboardType="numeric"
              />
            </View>

            {/* Business Hours */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Business Hours
              </Text>
              <Text
                style={[
                  styles.inputSubtext,
                  {color: theme.colors.textSecondary},
                ]}>
                Set your business operating hours
              </Text>

              <View style={styles.hoursContainer}>
                {daysOfWeek.map(day => (
                  <View key={day.key} style={styles.hoursRow}>
                    <Text style={[styles.dayLabel, {color: theme.colors.text}]}>
                      {day.label}
                    </Text>
                    <View style={styles.hoursInputs}>
                      <View style={styles.hoursInputContainer}>
                        <TouchableOpacity
                          style={[
                            styles.hoursTextInput,
                            {
                              backgroundColor: theme.colors.background,
                              borderColor: theme.colors.border,
                            },
                          ]}
                          onPress={() => {
                            setSelectedDay(day.key);
                            setTimePickerMode('open');
                            setCurrentTime(new Date());
                            setShowTimePicker(true);
                          }}>
                          <Text
                            style={[
                              styles.hoursTextInputText,
                              {
                                color: businessData.hours[day.key]?.open
                                  ? theme.colors.text
                                  : theme.colors.textSecondary,
                              },
                            ]}>
                            {businessData.hours[day.key]?.open || 'Open'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <Text
                        style={[
                          styles.hoursSeparator,
                          {color: theme.colors.textSecondary},
                        ]}>
                        -
                      </Text>
                      <View style={styles.hoursInputContainer}>
                        <TouchableOpacity
                          style={[
                            styles.hoursTextInput,
                            {
                              backgroundColor: theme.colors.background,
                              borderColor: theme.colors.border,
                            },
                          ]}
                          onPress={() => {
                            setSelectedDay(day.key);
                            setTimePickerMode('close');
                            setCurrentTime(new Date());
                            setShowTimePicker(true);
                          }}>
                          <Text
                            style={[
                              styles.hoursTextInputText,
                              {
                                color: businessData.hours[day.key]?.close
                                  ? theme.colors.text
                                  : theme.colors.textSecondary,
                              },
                            ]}>
                            {businessData.hours[day.key]?.close || 'Close'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ))}
              </View>

              {/* Public Holiday Notes */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  Public Holiday Notes
                </Text>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: theme.colors.background,
                      color: theme.colors.text,
                      borderColor: theme.colors.border,
                    },
                  ]}
                  placeholder="e.g., Closed on public holidays"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.hours.publicHolidayNotes}
                  onChangeText={text =>
                    setBusinessData(prev => ({
                      ...prev,
                      hours: {...prev.hours, publicHolidayNotes: text},
                    }))
                  }
                />
              </View>

              {/* 24x7 Toggle */}
              <View style={styles.toggleContainer}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  24/7 Operation
                </Text>
                <TouchableOpacity
                  style={[
                    styles.toggleButton,
                    {
                      backgroundColor: businessData.hours.is24x7
                        ? theme.colors.primary
                        : theme.colors.border,
                    },
                  ]}
                  onPress={() =>
                    setBusinessData(prev => ({
                      ...prev,
                      hours: {...prev.hours, is24x7: !prev.hours.is24x7},
                    }))
                  }>
                  <View
                    style={[
                      styles.toggleThumb,
                      {
                        transform: [
                          {translateX: businessData.hours.is24x7 ? 20 : 0},
                        ],
                      },
                    ]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.imageUploadButton,
                {borderColor: theme.colors.border},
              ]}
              onPress={handleImageUpload}
              disabled={isProcessing}>
              {isProcessing ? (
                <View style={styles.uploadingContainer}>
                  <ActivityIndicator
                    size="small"
                    color={theme.colors.primary}
                  />
                  <Text
                    style={[
                      styles.uploadingText,
                      {color: theme.colors.primary},
                    ]}>
                    Uploading...
                  </Text>
                </View>
              ) : (
                <>
                  <Icon
                    name="add-a-photo"
                    size={32}
                    color={theme.colors.primary}
                  />
                  <Text
                    style={[
                      styles.imageUploadText,
                      {color: theme.colors.text},
                    ]}>
                    Add Business Photos
                  </Text>
                  <Text
                    style={[
                      styles.imageUploadSubtext,
                      {color: theme.colors.textSecondary},
                    ]}>
                    Upload photos to showcase your business
                  </Text>
                </>
              )}
            </TouchableOpacity>

            {/* Gallery Display */}
            {businessData.gallery.length > 0 && (
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                  Uploaded Photos
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.galleryContainer}>
                  {businessData.gallery.map((imageUrl, index) => (
                    <View key={index} style={styles.galleryItem}>
                      <Image
                        source={{uri: imageUrl}}
                        style={styles.galleryImage}
                      />
                      <TouchableOpacity
                        style={styles.removeImageButton}
                        onPress={() => {
                          setBusinessData(prev => ({
                            ...prev,
                            gallery: prev.gallery.filter((_, i) => i !== index),
                          }));
                        }}>
                        <Icon name="close" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </ScrollView>
              </View>
            )}

            {/* Social Links */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Social Media Links
              </Text>

              <View style={styles.socialLinksContainer}>
                <View style={styles.socialLinkItem}>
                  <Text
                    style={[
                      styles.socialLinkLabel,
                      {color: theme.colors.textSecondary},
                    ]}>
                    Facebook
                  </Text>
                  <TextInput
                    style={[
                      styles.textInput,
                      {
                        backgroundColor: theme.colors.background,
                        color: theme.colors.text,
                        borderColor: urlErrors.facebook
                          ? theme.colors.error
                          : theme.colors.border,
                      },
                    ]}
                    placeholder="Facebook URL"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={businessData.socialLinks.facebook}
                    onChangeText={text => {
                      setBusinessData(prev => ({
                        ...prev,
                        socialLinks: {...prev.socialLinks, facebook: text},
                      }));
                      // const validation = validateURL(text, 'facebook');
                      // setUrlErrors(prev => ({
                      //   ...prev,
                      //   facebook: validation.message,
                      // }));
                    }}
                    keyboardType="url"
                    autoCapitalize="none"
                  />
                  {/* {urlErrors.facebook ? (
                    <Text
                      style={[styles.errorText, {color: theme.colors.error}]}>
                      {urlErrors.facebook}
                    </Text>
                  ) : null} */}
                </View>

                <View style={styles.socialLinkItem}>
                  <Text
                    style={[
                      styles.socialLinkLabel,
                      {color: theme.colors.textSecondary},
                    ]}>
                    Instagram
                  </Text>
                  <TextInput
                    style={[
                      styles.textInput,
                      {
                        backgroundColor: theme.colors.background,
                        color: theme.colors.text,
                        // borderColor: urlErrors.instagram
                        //   ? theme.colors.error
                        //   : theme.colors.border,
                      },
                    ]}
                    placeholder="Instagram URL"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={businessData.socialLinks.instagram}
                    onChangeText={text => {
                      setBusinessData(prev => ({
                        ...prev,
                        socialLinks: {...prev.socialLinks, instagram: text},
                      }));
                      // const validation = validateURL(text, 'instagram');
                      // setUrlErrors(prev => ({
                      //   ...prev,
                      //   instagram: validation.message,
                      // }));
                    }}
                    keyboardType="url"
                    autoCapitalize="none"
                  />
                  {/* {urlErrors.instagram ? (
                    <Text
                      style={[styles.errorText, {color: theme.colors.error}]}>
                      {urlErrors.instagram}
                    </Text>
                  ) : null} */}
                </View>

                <View style={styles.socialLinkItem}>
                  <Text
                    style={[
                      styles.socialLinkLabel,
                      {color: theme.colors.textSecondary},
                    ]}>
                    LinkedIn
                  </Text>
                  <TextInput
                    style={[
                      styles.textInput,
                      {
                        backgroundColor: theme.colors.background,
                        color: theme.colors.text,
                        // borderColor: urlErrors.linkedin
                        //   ? theme.colors.error
                        //   : theme.colors.border,
                      },
                    ]}
                    placeholder="LinkedIn URL"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={businessData.socialLinks.linkedin}
                    onChangeText={text => {
                      setBusinessData(prev => ({
                        ...prev,
                        socialLinks: {...prev.socialLinks, linkedin: text},
                      }));
                      // const validation = validateURL(text, 'linkedin');
                      // setUrlErrors(prev => ({
                      //   ...prev,
                      //   linkedin: validation.message,
                      // }));
                    }}
                    keyboardType="url"
                    autoCapitalize="none"
                  />
                  {/* {urlErrors.linkedin ? (
                    <Text
                      style={[styles.errorText, {color: theme.colors.error}]}>
                      {urlErrors.linkedin}
                    </Text>
                  ) : null} */}
                </View>
              </View>
            </View>

            {/* Intro Video */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Intro Video URL (Optional)
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="https://www.youtube.com/watch?v=..."
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.introVideo}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, introVideo: text}))
                }
                keyboardType="url"
              />
            </View>

            {/* Service Areas */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Service Areas
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="e.g., Melbourne CBD, Docklands (comma separated)"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.serviceAreas.join(', ')}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    serviceAreas: text
                      .split(',')
                      .map(area => area.trim())
                      .filter(area => area),
                  }))
                }
              />
            </View>

            {/* Keywords */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Keywords & Tags
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="e.g., restaurant, homemade, fresh food (comma separated)"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.keywords.join(', ')}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    keywords: text
                      .split(',')
                      .map(keyword => keyword.trim())
                      .filter(keyword => keyword),
                  }))
                }
              />
            </View>

            {/* Services */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Services Offered
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="e.g., Dine-in, Takeaway, Catering (comma separated)"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.services.join(', ')}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    services: text
                      .split(',')
                      .map(service => service.trim())
                      .filter(service => service),
                  }))
                }
              />
            </View>

            {/* Payment Methods */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Payment Methods
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="e.g., Cash, Credit Card, EFTPOS (comma separated)"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.paymentMethods.join(', ')}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    paymentMethods: text
                      .split(',')
                      .map(method => method.trim())
                      .filter(method => method),
                  }))
                }
              />
            </View>

            {/* Certifications */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Certifications
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="e.g., Food Safety Certified (comma separated)"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.certifications.join(', ')}
                onChangeText={text =>
                  setBusinessData(prev => ({
                    ...prev,
                    certifications: text
                      .split(',')
                      .map(cert => cert.trim())
                      .filter(cert => cert),
                  }))
                }
              />
            </View>

            {/* Promotions */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
                Promotions & Special Offers
              </Text>
              <TextInput
                style={[
                  styles.textAreaInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="e.g., Happy hour from 5pm to 7pm every Friday!"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.promotions}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, promotions: text}))
                }
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Listing Plans Section */}
          {/* <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Choose Your Listing Plan
            </Text>
            <Text
              style={[
                styles.sectionSubtitle,
                {color: theme.colors.textSecondary},
              ]}>
              Select the plan that best fits your business needs
            </Text>

            <View style={styles.plansContainer}>
              {listingPlans.map(renderPlanCard)}
            </View>
          </View> */}

          {/* Terms and Conditions */}
          <View style={styles.termsContainer}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setAgreeToTerms(!agreeToTerms)}>
              <View
                style={[
                  styles.checkbox,
                  {
                    backgroundColor: agreeToTerms
                      ? theme.colors.primary
                      : 'transparent',
                    borderColor: theme.colors.primary,
                  },
                ]}>
                {agreeToTerms && (
                  <Icon name="check" size={16} color="#FFFFFF" />
                )}
              </View>
              <Text style={[styles.termsText, {color: theme.colors.text}]}>
                I agree to the{' '}
                <Text style={{color: theme.colors.primary}}>
                  Terms of Service
                </Text>{' '}
                and{' '}
                <Text style={{color: theme.colors.primary}}>
                  Privacy Policy
                </Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Submit Button */}
          <View style={styles.submitContainer}>
              <TouchableOpacity
                style={[
                  styles.submitButton,
                  {
                    backgroundColor: agreeToTerms
                      ? theme.colors.success
                      : theme.colors.textSecondary,
                    opacity: agreeToTerms ? 1 : 0.6,
                  },
                ]}
                onPress={handleFreeListing}
                disabled={!agreeToTerms}>
                <Text style={styles.submitButtonText}>Submit </Text>
              </TouchableOpacity>
          
          </View>
        </ScrollView>
      </Animated.View>

      {renderCategoryModal()}
      {renderSubcategoryModal()}
      {renderHoursModal()}
      {renderTimePickerModal()}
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
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  section: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  textAreaInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    minHeight: 100,
  },
  selectInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    fontSize: 16,
    flex: 1,
  },
  imageUploadButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  imageUploadText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  imageUploadSubtext: {
    fontSize: 14,
    marginTop: 4,
  },
  plansContainer: {
    gap: 16,
  },
  planCard: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  planCardContent: {
    position: 'relative',
  },
  planBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 1,
  },
  planBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  planHeader: {
    padding: 24,
    alignItems: 'center',
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  planPricing: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  originalPrice: {
    fontSize: 16,
    color: '#FFFFFF',
    textDecorationLine: 'line-through',
    opacity: 0.7,
    marginRight: 8,
  },
  planPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  planDuration: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  planSavings: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    opacity: 0.9,
  },
  planFeatures: {
    padding: 24,
    paddingTop: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  termsContainer: {
    marginBottom: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  termsText: {
    fontSize: 14,
    flex: 1,
  },
  submitContainer: {
    marginBottom: 40,
  },
  submitButton: {
    borderRadius: 12,
    overflow: 'hidden',
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 80,
  },
  submitButtonContent: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  submitButtonSubtext: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
    marginTop: 4,
  },
  processingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  categoryText: {
    fontSize: 16,
    marginLeft: 12,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  galleryContainer: {
    marginTop: 10,
  },
  galleryItem: {
    position: 'relative',
    marginRight: 10,
  },
  galleryImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FF4444',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialLinksContainer: {
    gap: 15,
  },
  socialLinkItem: {
    marginBottom: 10,
  },
  socialLinkLabel: {
    fontSize: 14,
    marginBottom: 5,
  },
  inputSubtext: {
    fontSize: 14,
    marginBottom: 15,
    opacity: 0.8,
  },
  hoursContainer: {
    marginTop: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: 12,
    paddingVertical: 8,
    marginHorizontal: 4,
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  dayLabel: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 80,
  },
  hoursInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    marginLeft: 20,
  },
  hoursInputContainer: {
    flex: 1,
    maxWidth: 100,
  },
  hoursTextInput: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hoursTextInputText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  hoursSeparator: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 8,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  toggleButton: {
    width: 50,
    height: 30,
    borderRadius: 15,
    padding: 2,
  },
  toggleThumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
  },
  modalBody: {
    padding: 20,
  },
  timeInputContainer: {
    gap: 20,
  },
  timeInput: {
    gap: 8,
  },
  timeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  timeInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  timeTextInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 0,
  },
  timePickerIcon: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  uploadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadingText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  timePickerWrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },
  timePicker: {
    width: 200,
    height: 150,
  },
  errorText: {
    fontSize: 14,
    marginTop: 5,
  },
  // Logo upload styles
  logoPreviewContainer: {
    position: 'relative',
    marginBottom: 15,
    alignItems: 'center',
  },
  logoPreview: {
    width: 120,
    height: 120,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  removeLogoButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  logoUploadContainer: {
    gap: 15,
  },
  logoUploadButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  logoUploadText: {
    fontSize: 16,
    fontWeight: '600',
  },
  orText: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
  // Empty state styles
  emptyStateContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: 'center',
  },
  // Loading styles
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    fontSize: 14,
  },
  // Error and retry styles
  errorContainer: {
    alignItems: 'center',
    gap: 15,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  // Attribution footer styles
  attributionContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    marginTop: 20,
  },
  attributionText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  attributionCompany: {
    fontWeight: '600',
  },
});

export default AddListingScreen;
