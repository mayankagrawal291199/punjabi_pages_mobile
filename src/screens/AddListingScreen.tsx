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
  Easing,
  Modal,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { COLORS, SIZES, SHADOWS, ANIMATIONS, TYPESIZES } from '../constants/theme';
import Request from '../api/Request';

interface AddListingScreenProps {
  navigation: any;
}

interface ListingPlan {
  id: string;
  name: string;
  price: number;
  duration: string;
  originalPrice?: number;
  features: string[];
  color: string[];
  popular?: boolean;
  recommended?: boolean;
  badge?: string;
  savings?: string;
}

interface BusinessData {
  name: string;
  category: string;
  subcategory: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  images: string[];
  abn: string;
  establishedYear: number;
  contactPerson: string;
  alternateContacts: {
    phone: string;
    email: string;
  };
  addressDetails: {
    street: string;
    city: string;
    state: string;
    postcode: string;
  };
  location: {
    type: string;
    coordinates: number[];
  };
  serviceAreas: string[];
  hours: {
    monday: { open: string; close: string };
    tuesday: { open: string; close: string };
    wednesday: { open: string; close: string };
    thursday: { open: string; close: string };
    friday: { open: string; close: string };
    saturday: { open: string; close: string };
    sunday: { open: string; close: string };
    publicHolidayNotes: string;
    is24x7: boolean;
  };
  logoUrl: string;
  gallery: string[];
  introVideo: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    others: string[];
  };
  keywords: string[];
  services: string[];
  paymentMethods: string[];
  certifications: string[];
  promotions: string;
}

interface APICategory {
  category: string;
  subcategories: string[];
}

interface CategoriesResponse {
  success: boolean;
  data: {
    categories: APICategory[];
  };
}

const AddListingScreen: React.FC<AddListingScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const [selectedPlan, setSelectedPlan] = useState('featured');
  const [businessData, setBusinessData] = useState<BusinessData>({
    name: '',
    category: '',
    subcategory: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    images: [],
    abn: '',
    establishedYear: 2024,
    contactPerson: '',
    alternateContacts: {
      phone: '',
      email: '',
    },
    addressDetails: {
      street: '',
      city: '',
      state: '',
      postcode: '',
    },
    location: {
      type: 'Point',
      coordinates: [144.9631, -37.8136],
    },
    serviceAreas: [],
    hours: {
      monday: { open: '', close: '' },
      tuesday: { open: '', close: '' },
      wednesday: { open: '', close: '' },
      thursday: { open: '', close: '' },
      friday: { open: '', close: '' },
      saturday: { open: '', close: '' },
      sunday: { open: '', close: '' },
      publicHolidayNotes: '',
      is24x7: false,
    },
    logoUrl: '',
    gallery: [],
    introVideo: '',
    socialLinks: {
      facebook: '',
      instagram: '',
      linkedin: '',
      others: [],
    },
    keywords: [],
    services: [],
    paymentMethods: [],
    certifications: [],
    promotions: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showSubcategoryModal, setShowSubcategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<APICategory | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<APICategory[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [showHoursModal, setShowHoursModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string>('');
  const [tempHours, setTempHours] = useState<string>('');
  const [showFeaturesModal, setShowFeaturesModal] = useState(false);
  const [showServicesModal, setShowServicesModal] = useState(false);
  const [showPaymentMethodsModal, setShowPaymentMethodsModal] = useState(false);
  const [showCertificationsModal, setShowCertificationsModal] = useState(false);
  const [showKeywordsModal, setShowKeywordsModal] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  const daysOfWeek = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' },
  ];

  const quickHoursOptions = [
    '9:00 AM - 5:00 PM',
    '10:00 AM - 6:00 PM',
    '8:00 AM - 8:00 PM',
    '24 Hours',
    'Closed',
  ];

  const listingPlans: ListingPlan[] = [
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
    {
      id: 'featured',
      name: 'Featured Business',
      price: 39.99,
      originalPrice: 49.99,
      duration: 'month',
      features: [
        'Everything in Basic',
        'Featured placement in search',
        'Business photo gallery (10 photos)',
        'Priority customer support',
        'Social media links',
        'Business website link',
        'Enhanced business profile',
        'Monthly analytics report',
      ],
      color: theme.colors.gradientPrimary,
      popular: true,
      badge: 'MOST POPULAR',
      savings: 'Save $10/month',
    },
    {
      id: 'premium',
      name: 'Premium Business',
      price: 69.99,
      originalPrice: 99.99,
      duration: 'month',
      features: [
        'Everything in Featured',
        'Top banner placement',
        'Unlimited photo gallery',
        'Video content support',
        'Advanced analytics dashboard',
        'Custom business page design',
        'Priority customer support 24/7',
        'Special event promotions',
        'SEO optimization',
        'Social media integration',
      ],
      color: theme.colors.gradientSecondary,
      recommended: true,
      badge: 'BEST VALUE',
      savings: 'Save $30/month',
    },
  ];

  // Fetch categories from API
  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    try {
      const response = await Request.get('businesses/categories');
      console.log('Categories response:', response);
      
      if (response && response.success && response.data && response.data.categories) {
        setCategories(response.data.categories);
      } else {
        console.error('Invalid categories response:', response);
        Alert.alert('Error', 'Failed to load categories. Please try again.');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      Alert.alert('Error', 'Failed to load categories. Please try again.');
    } finally {
      setIsLoadingCategories(false);
    }
  };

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
    
    // Fetch categories when component mounts
    fetchCategories();
  }, []);

  const handlePayment = async () => {
    if (!businessData.name || !businessData.category || !businessData.subcategory || !businessData.address) {
      Alert.alert('Missing Information', 'Please fill in all required fields (Name, Category, Subcategory, Address)');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      
      if (selectedPlan !== 'basic') {
        Alert.alert(
          '🎉 Payment Successful!',
          `Your ${listingPlans.find(p => p.id === selectedPlan)?.name} subscription is now active!
          
Your business listing will be reviewed and published within 2-4 hours.

Thank you for joining Punjabi Pages community.`,
          [{ text: 'OK', onPress: () => navigation.navigate('BusinessListing') }]
        );
      }
    }, 2000);
  };

  const handleFreeListing = () => {
    if (!businessData.name || !businessData.category || !businessData.subcategory || !businessData.address) {
      Alert.alert('Missing Information', 'Please fill in all required fields (Name, Category, Subcategory, Address)');
      return;
    }

    Alert.alert(
      '✅ Free Listing Submitted!',
      'Your basic listing has been submitted successfully. It will be reviewed and published within 24-48 hours.',
      [{ text: 'OK', onPress: () => navigation.navigate('BusinessListing') }]
    );
  };

  const handleCategorySelect = (category: APICategory) => {
    setSelectedCategory(category);
    setBusinessData(prev => ({ ...prev, category: category.category, subcategory: '' }));
    setSelectedSubcategory(null);
    setShowCategoryModal(false);
  };

  const handleSubcategorySelect = (subcategory: string) => {
    setSelectedSubcategory(subcategory);
    setBusinessData(prev => ({ ...prev, subcategory: subcategory }));
    setShowSubcategoryModal(false);
  };

  const handleImageUpload = () => {
    Alert.alert(
      'Add Photos',
      'Choose how you want to add photos',
      [
        { 
          text: 'Camera', 
          onPress: () => {
            launchCamera({
              mediaType: 'photo',
              quality: 0.8,
              includeBase64: false,
            }, (response) => {
              if (response.assets && response.assets[0]) {
                uploadImage(response.assets[0]);
              }
            });
          }
        },
        { 
          text: 'Gallery', 
          onPress: () => {
            launchImageLibrary({
              mediaType: 'photo',
              quality: 0.8,
              includeBase64: false,
            }, (response) => {
              if (response.assets && response.assets[0]) {
                uploadImage(response.assets[0]);
              }
            });
          }
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const uploadImage = async (imageAsset: any) => {
    try {
      setIsProcessing(true);
      
      const formData = new FormData();
      formData.append('files', {
        uri: imageAsset.uri,
        type: imageAsset.type || 'image/jpeg',
        name: imageAsset.fileName || 'image.jpg',
      } as any);

      const response = await Request.post('upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response && response.urls && response.urls[0]) {
        setBusinessData(prev => ({
          ...prev,
          gallery: [...prev.gallery, response.urls[0]],
        }));
        Alert.alert('Success', 'Image uploaded successfully!');
      } else {
        Alert.alert('Error', 'Failed to upload image');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      Alert.alert('Error', 'Failed to upload image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleHoursEdit = (day: string) => {
    setSelectedDay(day);
    const dayHours = businessData.hours[day as keyof typeof businessData.hours];
    setTempHours(dayHours ? `${dayHours.open} - ${dayHours.close}` : '');
    setShowHoursModal(true);
  };

  const saveHours = () => {
    const [open, close] = tempHours.split(' - ');
    setBusinessData(prev => ({
      ...prev,
      hours: {
        ...prev.hours,
        [selectedDay]: { open: open || '', close: close || '' },
      },
    }));
    setShowHoursModal(false);
  };

  const addFeature = (feature: string) => {
    if (feature.trim() && !businessData.features.includes(feature.trim())) {
      setBusinessData(prev => ({
        ...prev,
        features: [...prev.features, feature.trim()],
      }));
    }
  };

  const removeFeature = (feature: string) => {
    setBusinessData(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature),
    }));
  };

  const addService = (service: string) => {
    if (service.trim() && !businessData.services.includes(service.trim())) {
      setBusinessData(prev => ({
        ...prev,
        services: [...prev.services, service.trim()],
      }));
    }
  };

  const removeService = (service: string) => {
    setBusinessData(prev => ({
      ...prev,
      services: prev.services.filter(s => s !== service),
    }));
  };

  const addPaymentMethod = (method: string) => {
    if (method.trim() && !businessData.paymentMethods.includes(method.trim())) {
      setBusinessData(prev => ({
        ...prev,
        paymentMethods: [...prev.paymentMethods, method.trim()],
      }));
    }
  };

  const removePaymentMethod = (method: string) => {
    setBusinessData(prev => ({
      ...prev,
      paymentMethods: prev.paymentMethods.filter(m => m !== method),
    }));
  };

  const addCertification = (cert: string) => {
    if (cert.trim() && !businessData.certifications.includes(cert.trim())) {
      setBusinessData(prev => ({
        ...prev,
        certifications: [...prev.certifications, cert.trim()],
      }));
    }
  };

  const removeCertification = (cert: string) => {
    setBusinessData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(c => c !== cert),
    }));
  };

  const renderPlanCard = (plan: ListingPlan) => {
    const isSelected = selectedPlan === plan.id;
    
    return (
      <Animated.View
        key={plan.id}
        style={[
          styles.planCard,
          { backgroundColor: theme.colors.surface },
          isSelected && styles.selectedPlanCard,
          {
            transform: [{ scale: isSelected ? scaleAnim : 1 }],
          },
        ]}
      >
        {plan.badge && (
          <LinearGradient
            colors={plan.color}
            style={styles.planBadge}
          >
            <Text style={styles.planBadgeText}>{plan.badge}</Text>
          </LinearGradient>
        )}
        
        <TouchableOpacity
          style={styles.planContent}
          onPress={() => setSelectedPlan(plan.id)}
          activeOpacity={0.8}
        >
          <LinearGradient colors={plan.color} style={styles.planHeader}>
            <Text style={styles.planName}>{plan.name}</Text>
            
            <View style={styles.priceContainer}>
              {plan.originalPrice && (
                <Text style={styles.originalPrice}>${plan.originalPrice}</Text>
              )}
              
              <View style={styles.pricingInfo}>
                {plan.price === 0 ? (
                  <Text style={styles.freeText}>FREE</Text>
                ) : (
                  <View style={styles.currentPriceRow}>
                    <Text style={styles.currency}>$</Text>
                    <Text style={styles.price}>{plan.price}</Text>
                    <Text style={styles.duration}>/{plan.duration}</Text>
                  </View>
                )}
              </View>
              
              {plan.savings && (
                <Text style={styles.savings}>{plan.savings}</Text>
              )}
            </View>
          </LinearGradient>
          
          <View style={styles.featuresContainer}>
            {plan.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Icon 
                  name="check-circle" 
                  size={TYPESIZES.iconMedium} 
                  color={theme.colors.success} 
                />
                <Text style={[
                  styles.featureText,
                  { color: theme.colors.text },
                  isSelected && styles.selectedFeatureText
                ]}>
                  {feature}
                </Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>
        
        {isSelected && (
          <View style={styles.selectedIndicator}>
            <Icon name="check-circle" size={TYPESIZES.iconLarge} color={theme.colors.success} />
          </View>
        )}
      </Animated.View>
    );
  };

  const renderCategoryModal = () => (
    <Modal
      visible={showCategoryModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowCategoryModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Select Category</Text>
            <TouchableOpacity onPress={() => setShowCategoryModal(false)}>
              <Icon name="close" size={TYPESIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          {isLoadingCategories ? (
            <View style={styles.loadingContainer}>
              <Text style={[styles.loadingText, { color: theme.colors.text }]}>Loading categories...</Text>
            </View>
          ) : (
            <FlatList
              data={categories}
              keyExtractor={(item) => item.category}
              style={styles.categoryModalList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.categoryModalItem}
                  onPress={() => handleCategorySelect(item)}
                >
                  <View style={[styles.categoryModalIcon, { backgroundColor: `${theme.colors.primary}20` }]}>
                    <Icon name="category" size={TYPESIZES.iconLarge} color={theme.colors.primary} />
                  </View>
                  <View style={styles.categoryModalInfo}>
                    <Text style={[styles.categoryModalName, { color: theme.colors.text }]}>{item.category}</Text>
                    <Text style={[styles.categoryModalDesc, { color: theme.colors.textSecondary }]}>
                      {item.subcategories.length} subcategories available
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </View>
    </Modal>
  );

  const renderSubcategoryModal = () => (
    <Modal
      visible={showSubcategoryModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowSubcategoryModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Select Subcategory</Text>
            <TouchableOpacity onPress={() => setShowSubcategoryModal(false)}>
              <Icon name="close" size={TYPESIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={selectedCategory ? selectedCategory.subcategories : []}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.subcategoryModalItem}
                onPress={() => handleSubcategorySelect(item)}
              >
                <Text style={[styles.subcategoryModalName, { color: theme.colors.text }]}>{item}</Text>
                <Icon name="chevron-right" size={TYPESIZES.iconMedium} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  const renderHoursModal = () => (
    <Modal
      visible={showHoursModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowHoursModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              Edit {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)} Hours
            </Text>
            <TouchableOpacity onPress={() => setShowHoursModal(false)}>
              <Icon name="close" size={TYPESIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalBody}>
            <TextInput
              style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
              placeholder="e.g., 9:00 AM - 5:00 PM"
              placeholderTextColor={theme.colors.textSecondary}
              value={tempHours}
              onChangeText={setTempHours}
            />
            
            <View style={styles.quickHours}>
              <Text style={[styles.quickHoursTitle, { color: theme.colors.text }]}>Quick Options:</Text>
              {quickHoursOptions.map(hours => (
                <TouchableOpacity
                  key={hours}
                  style={[styles.quickHoursButton, { backgroundColor: theme.colors.primaryLight }]}
                  onPress={() => setTempHours(hours)}
                >
                  <Text style={[styles.quickHoursText, { color: theme.colors.primary }]}>{hours}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: theme.colors.textSecondary }]}
              onPress={() => setShowHoursModal(false)}
            >
              <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: theme.colors.primary }]}
              onPress={saveHours}
            >
              <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>Save</Text>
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
      onRequestClose={() => setShowFeaturesModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Add Feature</Text>
            <TouchableOpacity onPress={() => setShowFeaturesModal(false)}>
              <Icon name="close" size={TYPESIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalBody}>
            <TextInput
              style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
              placeholder="Enter feature or amenity"
              placeholderTextColor={theme.colors.textSecondary}
              onSubmitEditing={(e) => {
                addFeature(e.nativeEvent.text);
                setShowFeaturesModal(false);
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderServicesModal = () => (
    <Modal
      visible={showServicesModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowServicesModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Add Service</Text>
            <TouchableOpacity onPress={() => setShowServicesModal(false)}>
              <Icon name="close" size={TYPESIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalBody}>
            <TextInput
              style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
              placeholder="Enter service offered"
              placeholderTextColor={theme.colors.textSecondary}
              onSubmitEditing={(e) => {
                addService(e.nativeEvent.text);
                setShowServicesModal(false);
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderPaymentMethodsModal = () => (
    <Modal
      visible={showPaymentMethodsModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowPaymentMethodsModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Add Payment Method</Text>
            <TouchableOpacity onPress={() => setShowPaymentMethodsModal(false)}>
              <Icon name="close" size={TYPESIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalBody}>
            <TextInput
              style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
              placeholder="Enter payment method"
              placeholderTextColor={theme.colors.textSecondary}
              onSubmitEditing={(e) => {
                addPaymentMethod(e.nativeEvent.text);
                setShowPaymentMethodsModal(false);
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderCertificationsModal = () => (
    <Modal
      visible={showCertificationsModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowCertificationsModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Add Certification</Text>
            <TouchableOpacity onPress={() => setShowCertificationsModal(false)}>
              <Icon name="close" size={TYPESIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalBody}>
            <TextInput
              style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
              placeholder="Enter certification"
              placeholderTextColor={theme.colors.textSecondary}
              onSubmitEditing={(e) => {
                addCertification(e.nativeEvent.text);
                setShowCertificationsModal(false);
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.background === '#121212' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.primary}
      />
      
      {/* Header */}
      <LinearGradient colors={theme.colors.gradientPrimary} style={styles.header}>
        <Animated.View
          style={[
            styles.headerContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={TYPESIZES.iconLarge} color={theme.colors.textInverse} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.colors.textInverse }]}>List Your Business</Text>
          <View style={styles.headerSpacer} />
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Business Information Form */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Business Information</Text>
          
          <View style={[styles.formContainer, { backgroundColor: theme.colors.surface }]}>
            {/* Business Name */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Business Name *</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Enter your business name"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.name}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, name: text }))}
              />
            </View>

            {/* Category Selection */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Category *</Text>
              <TouchableOpacity
                style={[styles.selectInput, { backgroundColor: theme.colors.background }]}
                onPress={() => setShowCategoryModal(true)}
              >
                <Text style={[
                  styles.selectText,
                  { color: businessData.category ? theme.colors.text : theme.colors.textSecondary }
                ]}>
                  {businessData.category || 'Select business category'}
                </Text>
                <Icon name="keyboard-arrow-down" size={TYPESIZES.iconMedium} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Subcategory Selection */}
            {businessData.category && (
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Subcategory</Text>
                <TouchableOpacity
                  style={[styles.selectInput, { backgroundColor: theme.colors.background }]}
                  onPress={() => setShowSubcategoryModal(true)}
                >
                  <Text style={[
                    styles.selectText,
                    { color: businessData.subcategory ? theme.colors.text : theme.colors.textSecondary }
                  ]}>
                    {businessData.subcategory || 'Select subcategory (optional)'}
                  </Text>
                  <Icon name="keyboard-arrow-down" size={TYPESIZES.iconMedium} color={theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>
            )}

            {/* Address */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Business Address *</Text>
              <TextInput
                style={[styles.textInput, styles.textAreaInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Enter complete business address"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.address}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, address: text }))}
                multiline
                numberOfLines={2}
              />
            </View>

            {/* Phone & Email Row */}
            <View style={styles.rowInputs}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: TYPESIZES.small }]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Phone Number</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                  placeholder="+1 XXX XXX XXXX"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.phone}
                  onChangeText={(text) => setBusinessData(prev => ({ ...prev, phone: text }))}
                  keyboardType="phone-pad"
                />
              </View>
              
              <View style={[styles.inputGroup, { flex: 1, marginLeft: TYPESIZES.small }]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Email</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                  placeholder="business@example.com"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.email}
                  onChangeText={(text) => setBusinessData(prev => ({ ...prev, email: text }))}
                  keyboardType="email-address"
                />
              </View>
            </View>

            {/* Website */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Website (Optional)</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="www.yourbusiness.com"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.website}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, website: text }))}
                keyboardType="url"
              />
            </View>

            {/* ABN */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>ABN (Optional)</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Enter your ABN"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.abn}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, abn: text }))}
                keyboardType="numeric"
              />
            </View>

            {/* Established Year */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Established Year</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="e.g., 2015"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.establishedYear.toString()}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, establishedYear: parseInt(text) || 2024 }))}
                keyboardType="numeric"
              />
            </View>

            {/* Contact Person */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Contact Person</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Enter contact person name"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.contactPerson}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, contactPerson: text }))}
              />
            </View>

            {/* Alternate Contacts */}
            <View style={styles.rowInputs}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: TYPESIZES.small }]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Alternate Phone</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                  placeholder="Alternate phone"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.alternateContacts.phone}
                  onChangeText={(text) => setBusinessData(prev => ({ 
                    ...prev, 
                    alternateContacts: { ...prev.alternateContacts, phone: text }
                  }))}
                  keyboardType="phone-pad"
                />
              </View>
              
              <View style={[styles.inputGroup, { flex: 1, marginLeft: TYPESIZES.small }]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Alternate Email</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                  placeholder="Alternate email"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.alternateContacts.email}
                  onChangeText={(text) => setBusinessData(prev => ({ 
                    ...prev, 
                    alternateContacts: { ...prev.alternateContacts, email: text }
                  }))}
                  keyboardType="email-address"
                />
              </View>
            </View>

            {/* Address Details */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Street Address</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Enter street address"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.addressDetails.street}
                onChangeText={(text) => setBusinessData(prev => ({ 
                  ...prev, 
                  addressDetails: { ...prev.addressDetails, street: text }
                }))}
              />
            </View>

            <View style={styles.rowInputs}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: TYPESIZES.small }]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>City</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                  placeholder="Enter city"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.addressDetails.city}
                  onChangeText={(text) => setBusinessData(prev => ({ 
                    ...prev, 
                    addressDetails: { ...prev.addressDetails, city: text }
                  }))}
                />
              </View>
              
              <View style={[styles.inputGroup, { flex: 1, marginLeft: TYPESIZES.small }]}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>State</Text>
                <TextInput
                  style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                  placeholder="Enter state"
                  placeholderTextColor={theme.colors.textSecondary}
                  value={businessData.addressDetails.state}
                  onChangeText={(text) => setBusinessData(prev => ({ 
                    ...prev, 
                    addressDetails: { ...prev.addressDetails, state: text }
                  }))}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Postcode</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Enter postcode"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.addressDetails.postcode}
                onChangeText={(text) => setBusinessData(prev => ({ 
                  ...prev, 
                  addressDetails: { ...prev.addressDetails, postcode: text }
                }))}
                keyboardType="numeric"
              />
            </View>

            {/* Description */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Business Description</Text>
              <TextInput
                style={[styles.textInput, styles.textAreaInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Tell customers about your business, services, and what makes you special..."
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.description}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, description: text }))}
                multiline
                numberOfLines={4}
              />
            </View>

            {/* Image Upload */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Business Photos</Text>
              <TouchableOpacity 
                style={[styles.imageUploadButton, { borderColor: theme.colors.primary }]} 
                onPress={handleImageUpload}
              >
                <Icon name="add-a-photo" size={TYPESIZES.iconLarge} color={theme.colors.primary} />
                <Text style={[styles.imageUploadText, { color: theme.colors.primary }]}>Add Photos</Text>
                <Text style={[styles.imageUploadSubtext, { color: theme.colors.textSecondary }]}>
                  Upload business photos to attract more customers
                </Text>
              </TouchableOpacity>
            </View>

            {/* Gallery Display */}
            {businessData.gallery.length > 0 && (
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Uploaded Photos</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.galleryContainer}>
                  {businessData.gallery.map((imageUrl, index) => (
                    <View key={index} style={styles.galleryItem}>
                      <Image source={{ uri: imageUrl }} style={styles.galleryImage} />
                      <TouchableOpacity
                        style={styles.removeImageButton}
                        onPress={() => {
                          setBusinessData(prev => ({
                            ...prev,
                            gallery: prev.gallery.filter((_, i) => i !== index)
                          }));
                        }}
                      >
                        <Icon name="close" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </ScrollView>
              </View>
            )}

            {/* Social Links */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Social Media Links</Text>
              
              <View style={styles.socialLinksContainer}>
                <View style={styles.socialLinkItem}>
                  <Text style={[styles.socialLinkLabel, { color: theme.colors.textSecondary }]}>Facebook</Text>
                  <TextInput
                    style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                    placeholder="Facebook URL"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={businessData.socialLinks.facebook}
                    onChangeText={(text) => setBusinessData(prev => ({ 
                      ...prev, 
                      socialLinks: { ...prev.socialLinks, facebook: text }
                    }))}
                  />
                </View>
                
                <View style={styles.socialLinkItem}>
                  <Text style={[styles.socialLinkLabel, { color: theme.colors.textSecondary }]}>Instagram</Text>
                  <TextInput
                    style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                    placeholder="Instagram URL"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={businessData.socialLinks.instagram}
                    onChangeText={(text) => setBusinessData(prev => ({ 
                      ...prev, 
                      socialLinks: { ...prev.socialLinks, instagram: text }
                    }))}
                  />
                </View>
                
                <View style={styles.socialLinkItem}>
                  <Text style={[styles.socialLinkLabel, { color: theme.colors.textSecondary }]}>LinkedIn</Text>
                  <TextInput
                    style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                    placeholder="LinkedIn URL"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={businessData.socialLinks.linkedin}
                    onChangeText={(text) => setBusinessData(prev => ({ 
                      ...prev, 
                      socialLinks: { ...prev.socialLinks, linkedin: text }
                    }))}
                  />
                </View>
              </View>
            </View>

            {/* Intro Video */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Intro Video URL (Optional)</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="https://www.youtube.com/watch?v=..."
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.introVideo}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, introVideo: text }))}
                keyboardType="url"
              />
            </View>
          </View>
        </Animated.View>

        {/* Business Hours Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Business Hours</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.colors.textSecondary }]}>
            Set your business operating hours to help customers know when you're open
          </Text>
          
          <View style={[styles.formContainer, { backgroundColor: theme.colors.surface }]}>
            {daysOfWeek.map(day => (
              <TouchableOpacity
                key={day.key}
                style={styles.hoursRow}
                onPress={() => handleHoursEdit(day.key)}
              >
                <Text style={[styles.dayLabel, { color: theme.colors.text }]}>
                  {day.label}
                </Text>
                <View style={styles.hoursValue}>
                  <Text style={[styles.hoursText, { color: theme.colors.textSecondary }]}>
                    {(() => {
                      const dayHours = businessData.hours[day.key as keyof typeof businessData.hours];
                      if (dayHours && dayHours.open && dayHours.close) {
                        return `${dayHours.open} - ${dayHours.close}`;
                      }
                      return 'Closed';
                    })()}
                  </Text>
                  <Icon name="edit" size={16} color={theme.colors.textSecondary} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Features & Services Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Features & Services</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.colors.textSecondary }]}>
            Add features, services, and other details to help customers find you
          </Text>
          
          <View style={[styles.formContainer, { backgroundColor: theme.colors.surface }]}>
            {/* Keywords */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Keywords & Tags</Text>
              <View style={styles.featuresContainer}>
                {businessData.keywords.map((keyword, index) => (
                  <View key={index} style={[styles.featureChip, { backgroundColor: theme.colors.primaryLight }]}>
                    <Text style={[styles.featureText, { color: theme.colors.primary }]}>{keyword}</Text>
                    <TouchableOpacity onPress={() => removeKeyword(keyword)}>
                      <Icon name="close" size={16} color={theme.colors.primary} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => setShowKeywordsModal(true)}
              >
                <Icon name="add" size={20} color="#FFFFFF" />
                <Text style={[styles.addButtonText, { color: '#FFFFFF' }]}>Add Keyword</Text>
              </TouchableOpacity>
            </View>

            {/* Services */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Services Offered</Text>
              <View style={styles.featuresContainer}>
                {businessData.services.map((service, index) => (
                  <View key={index} style={[styles.featureChip, { backgroundColor: theme.colors.primaryLight }]}>
                    <Text style={[styles.featureText, { color: theme.colors.primary }]}>{service}</Text>
                    <TouchableOpacity onPress={() => removeService(service)}>
                      <Icon name="close" size={16} color={theme.colors.primary} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => setShowServicesModal(true)}
              >
                <Icon name="add" size={20} color="#FFFFFF" />
                <Text style={[styles.addButtonText, { color: '#FFFFFF' }]}>Add Service</Text>
              </TouchableOpacity>
            </View>

            {/* Payment Methods */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Payment Methods</Text>
              <View style={styles.featuresContainer}>
                {businessData.paymentMethods.map((method, index) => (
                  <View key={index} style={[styles.featureChip, { backgroundColor: theme.colors.primaryLight }]}>
                    <Text style={[styles.featureText, { color: theme.colors.primary }]}>{method}</Text>
                    <TouchableOpacity onPress={() => removePaymentMethod(method)}>
                      <Icon name="close" size={16} color={theme.colors.primary} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => setShowPaymentMethodsModal(true)}
              >
                <Icon name="add" size={20} color="#FFFFFF" />
                <Text style={[styles.addButtonText, { color: '#FFFFFF' }]}>Add Payment Method</Text>
              </TouchableOpacity>
            </View>

            {/* Certifications */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Certifications</Text>
              <View style={styles.featuresContainer}>
                {businessData.certifications.map((cert, index) => (
                  <View key={index} style={[styles.featureChip, { backgroundColor: theme.colors.primaryLight }]}>
                    <Text style={[styles.featureText, { color: theme.colors.primary }]}>{cert}</Text>
                    <TouchableOpacity onPress={() => removeCertification(cert)}>
                      <Icon name="close" size={16} color={theme.colors.primary} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => setShowCertificationsModal(true)}
              >
                <Icon name="add" size={20} color="#FFFFFF" />
                <Text style={[styles.addButtonText, { color: '#FFFFFF' }]}>Add Certification</Text>
              </TouchableOpacity>
            </View>

            {/* Promotions */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Promotions & Offers</Text>
              <TextInput
                style={[styles.textInput, styles.textAreaInput, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                placeholder="Describe any current promotions, special offers, or deals..."
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.promotions}
                onChangeText={(text) => setBusinessData(prev => ({ ...prev, promotions: text }))}
                multiline
                numberOfLines={3}
              />
            </View>
          </View>
        </Animated.View>

        {/* Plans Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Choose Your Plan</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.colors.textSecondary }]}>
            Select the perfect plan to maximize your business visibility
          </Text>
          
          <View style={styles.plansContainer}>
            {listingPlans.map(renderPlanCard)}
          </View>
        </Animated.View>

        {/* Terms and Payment */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.termsContainer}>
            <TouchableOpacity
              style={styles.termsRow}
              onPress={() => setAgreeToTerms(!agreeToTerms)}
            >
              <Icon
                name={agreeToTerms ? "check-box" : "check-box-outline-blank"}
                size={TYPESIZES.iconMedium}
                color={agreeToTerms ? theme.colors.primary : theme.colors.textSecondary}
              />
              <Text style={[styles.termsText, { color: theme.colors.text }]}>
                I agree to the{' '}
                <Text style={[styles.linkText, { color: theme.colors.primary }]}>Terms and Conditions</Text>
                {' '}and{' '}
                <Text style={[styles.linkText, { color: theme.colors.primary }]}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.paymentButton, !agreeToTerms && styles.disabledButton]}
            onPress={selectedPlan === 'basic' ? handleFreeListing : handlePayment}
            disabled={!agreeToTerms || isProcessing}
          >
            <LinearGradient
              colors={!agreeToTerms ? [theme.colors.textSecondary, theme.colors.textTertiary] : theme.colors.gradientPrimary}
              style={styles.paymentButtonGradient}
            >
              {isProcessing ? (
                <Animated.View style={styles.loadingContainer}>
                  <Animated.View style={styles.loadingSpinner} />
                  <Text style={[styles.paymentButtonText, { color: theme.colors.textInverse }]}>Processing...</Text>
                </Animated.View>
              ) : (
                <>
                  <Icon 
                    name={selectedPlan === 'basic' ? "check" : "payment"} 
                    size={TYPESIZES.iconMedium} 
                    color={theme.colors.textInverse} 
                  />
                  <Text style={[styles.paymentButtonText, { color: theme.colors.textInverse }]}>
                    {selectedPlan === 'basic' ? 'Submit Free Listing' : 'Continue to Payment'}
                  </Text>
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Modals */}
      {renderCategoryModal()}
      {renderSubcategoryModal()}
      {renderHoursModal()}
      {renderFeaturesModal()}
      {renderServicesModal()}
      {renderPaymentMethodsModal()}
      {renderCertificationsModal()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + TYPESIZES.medium : TYPESIZES.extraLarge,
    paddingBottom: TYPESIZES.large,
    paddingHorizontal: TYPESIZES.large,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: TYPESIZES.small,
  },
  headerTitle: {
    fontSize: TYPESIZES.h2,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: TYPESIZES.iconLarge + TYPESIZES.small * 2,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: TYPESIZES.extraLarge,
    paddingHorizontal: TYPESIZES.large,
  },
  sectionTitle: {
    fontSize: TYPESIZES.h3,
    fontWeight: 'bold',
    marginBottom: TYPESIZES.small,
  },
  sectionSubtitle: {
    fontSize: TYPESIZES.body1,
    lineHeight: 24,
    marginBottom: TYPESIZES.large,
  },
  formContainer: {
    borderRadius: TYPESIZES.radiusLarge,
    padding: TYPESIZES.large,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  inputGroup: {
    marginBottom: TYPESIZES.large,
  },
  inputLabel: {
    fontSize: TYPESIZES.body1,
    fontWeight: '600',
    marginBottom: TYPESIZES.small,
  },
  textInput: {
    borderRadius: TYPESIZES.radiusMedium,
    paddingHorizontal: TYPESIZES.medium,
    paddingVertical: TYPESIZES.medium,
    fontSize: TYPESIZES.body1,
    minHeight: 48,
  },
  textAreaInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  selectInput: {
    borderRadius: TYPESIZES.radiusMedium,
    paddingHorizontal: TYPESIZES.medium,
    paddingVertical: TYPESIZES.medium,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
  },
  selectText: {
    fontSize: TYPESIZES.body1,
    flex: 1,
  },
  rowInputs: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  imageUploadButton: {
    borderRadius: TYPESIZES.radiusMedium,
    padding: TYPESIZES.large,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  imageUploadText: {
    fontSize: TYPESIZES.body1,
    fontWeight: '600',
    marginTop: TYPESIZES.small,
  },
  imageUploadSubtext: {
    fontSize: TYPESIZES.body2,
    textAlign: 'center',
    marginTop: TYPESIZES.xs,
  },
  plansContainer: {
    gap: TYPESIZES.medium,
  },
  planCard: {
    borderRadius: TYPESIZES.radiusLarge,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  selectedPlanCard: {
    elevation: 8,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  planBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    paddingHorizontal: TYPESIZES.medium,
    paddingVertical: TYPESIZES.xs,
    borderBottomLeftRadius: TYPESIZES.radiusMedium,
    zIndex: 1,
  },
  planBadgeText: {
    fontSize: TYPESIZES.caption,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  planContent: {
    overflow: 'hidden',
  },
  planHeader: {
    padding: TYPESIZES.large,
    alignItems: 'center',
  },
  planName: {
    fontSize: TYPESIZES.h4,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: TYPESIZES.medium,
    textAlign: 'center',
  },
  priceContainer: {
    alignItems: 'center',
  },
  pricingInfo: {
    alignItems: 'center',
  },
  originalPrice: {
    fontSize: TYPESIZES.body1,
    color: '#FFFFFF',
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  currentPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  freeText: {
    fontSize: TYPESIZES.h2,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  currency: {
    fontSize: TYPESIZES.h5,
    color: '#FFFFFF',
  },
  price: {
    fontSize: TYPESIZES.h2,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  duration: {
    fontSize: TYPESIZES.body2,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  savings: {
    fontSize: TYPESIZES.body2,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: TYPESIZES.xs,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: TYPESIZES.small,
    paddingVertical: TYPESIZES.xs,
    borderRadius: TYPESIZES.radiusSmall,
  },
  featuresContainer: {
    padding: TYPESIZES.large,
    gap: TYPESIZES.medium,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: TYPESIZES.medium,
  },
  featureText: {
    fontSize: TYPESIZES.body1,
    flex: 1,
  },
  selectedFeatureText: {
    fontWeight: '600',
  },
  selectedIndicator: {
    position: 'absolute',
    top: TYPESIZES.medium,
    left: TYPESIZES.medium,
    zIndex: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: TYPESIZES.radiusXL,
    borderTopRightRadius: TYPESIZES.radiusXL,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: TYPESIZES.large,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  modalTitle: {
    fontSize: TYPESIZES.h4,
    fontWeight: 'bold',
  },
  categoryModalList: {
    maxHeight: 400,
  },
  categoryModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: TYPESIZES.large,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  categoryModalIcon: {
    width: TYPESIZES.iconXL,
    height: TYPESIZES.iconXL,
    borderRadius: TYPESIZES.iconXL / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: TYPESIZES.medium,
  },
  categoryModalInfo: {
    flex: 1,
  },
  categoryModalName: {
    fontSize: TYPESIZES.body1,
    fontWeight: '600',
  },
  categoryModalDesc: {
    fontSize: TYPESIZES.body2,
    marginTop: TYPESIZES.xs,
  },
  subcategoryModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: TYPESIZES.large,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  subcategoryModalName: {
    fontSize: TYPESIZES.body1,
  },
  termsContainer: {
    marginBottom: TYPESIZES.large,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: TYPESIZES.medium,
  },
  termsText: {
    fontSize: TYPESIZES.body2,
    flex: 1,
    lineHeight: 20,
  },
  linkText: {
    fontWeight: '600',
  },
  paymentButton: {
    borderRadius: TYPESIZES.radiusMedium,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  disabledButton: {
    opacity: 0.6,
  },
  paymentButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: TYPESIZES.medium,
    gap: TYPESIZES.small,
    height: 56,
  },
  paymentButtonText: {
    fontSize: TYPESIZES.h5,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingSpinner: {
    width: TYPESIZES.iconMedium,
    height: TYPESIZES.iconMedium,
    borderRadius: TYPESIZES.iconMedium / 2,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderTopColor: 'transparent',
    marginRight: TYPESIZES.small,
  },
  loadingText: {
    fontSize: TYPESIZES.body1,
    textAlign: 'center',
    padding: TYPESIZES.large,
  },
  // Hours styles
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: TYPESIZES.medium,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  dayLabel: {
    fontSize: TYPESIZES.body1,
    fontWeight: '600',
  },
  hoursValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hoursText: {
    fontSize: TYPESIZES.body1,
    marginRight: TYPESIZES.small,
  },
  quickHours: {
    marginTop: TYPESIZES.large,
  },
  quickHoursTitle: {
    fontSize: TYPESIZES.body1,
    fontWeight: '600',
    marginBottom: TYPESIZES.small,
  },
  quickHoursButton: {
    paddingHorizontal: TYPESIZES.medium,
    paddingVertical: TYPESIZES.small,
    borderRadius: TYPESIZES.radiusMedium,
    marginBottom: TYPESIZES.small,
  },
  quickHoursText: {
    fontSize: TYPESIZES.body2,
  },
  // Features and services styles
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: TYPESIZES.small,
    marginBottom: TYPESIZES.medium,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: TYPESIZES.medium,
    paddingVertical: TYPESIZES.small,
    borderRadius: TYPESIZES.radiusMedium,
    marginBottom: TYPESIZES.small,
  },
  featureText: {
    fontSize: TYPESIZES.body2,
    marginRight: TYPESIZES.small,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: TYPESIZES.medium,
    paddingVertical: TYPESIZES.small,
    borderRadius: TYPESIZES.radiusMedium,
  },
  addButtonText: {
    fontSize: TYPESIZES.body2,
    fontWeight: '600',
    marginLeft: TYPESIZES.small,
  },
  // Modal styles
  modalBody: {
    padding: TYPESIZES.large,
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: TYPESIZES.large,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  modalButton: {
    flex: 1,
    paddingVertical: TYPESIZES.medium,
    borderRadius: TYPESIZES.radiusMedium,
    alignItems: 'center',
    marginHorizontal: TYPESIZES.small,
  },
  modalButtonText: {
    fontSize: TYPESIZES.body1,
    fontWeight: '600',
  },
});

export default AddListingScreen; 