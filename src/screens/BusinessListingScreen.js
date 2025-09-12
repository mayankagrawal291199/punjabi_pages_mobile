import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Easing,
  Alert,
  TextInput,
  Switch,
  Platform,
  Image,
  Modal,
  FlatList,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  COLORS,
  SIZES,
  SHADOWS,
  ANIMATIONS,
  TYPESIZES,
} from '../constants/theme';
import {useTheme} from '../contexts/ThemeContext';
import {businessListings, searchBusinesses} from '../constants/businessData';
import Request from '../api/Request';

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
    color: [COLORS.gray, COLORS.darkGray],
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
    color: COLORS.gradientPrimary,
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
    color: COLORS.gradientSecondary,
    recommended: true,
    badge: 'BEST VALUE',
    savings: 'Save $30/month',
  },
];

const BusinessListingScreen = ({navigation}) => {
  const {theme} = useTheme();
  const [selectedPlan, setSelectedPlan] = useState('featured');
  const [businessData, setBusinessData] = useState({
    name: '',
    category: '',
    subcategory: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    images: [],
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showSubcategoryModal, setShowSubcategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [businesses, setBusinesses] = useState(businessListings);
  const [filteredBusinesses, setFilteredBusinesses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    const entranceAnimation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: ANIMATIONS.verySlow,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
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

    // Initialize with business data
    setBusinesses(businessListings);

    // Fetch categories when component mounts
    fetchCategories();
  }, []);

  useEffect(() => {
    filterBusinesses();
  }, [searchQuery, selectedFilter, selectedStatus]);

  // Fetch categories from API
  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    try {
      const response = await Request.get('businesses/categories');
      console.log('Categories response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load categories. Please try again.',
        );
        return;
      }

      if (
        response &&
        response.success &&
        response.data &&
        response.data.categories
      ) {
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

  const handlePayment = async () => {
    if (!agreeToTerms) {
      Alert.alert('Terms Required', 'Please agree to the terms and conditions');
      return;
    }

    if (!businessData.name || !businessData.category || !businessData.address) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    const selectedPlanData = listingPlans.find(
      plan => plan.id === selectedPlan,
    );
    if (!selectedPlanData || selectedPlanData.price === 0) {
      handleFreeListing();
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      Alert.alert(
        'Payment Successful!',
        `Your business has been listed with the ${selectedPlanData.name} plan.`,
        [{text: 'OK', onPress: () => navigation.goBack()}],
      );
    } catch (error) {
      Alert.alert('Payment Failed', 'Please try again later.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFreeListing = () => {
    Alert.alert(
      'Free Listing Submitted!',
      'Your basic listing has been submitted successfully.',
      [{text: 'OK', onPress: () => navigation.goBack()}],
    );
  };

  const handleCategorySelect = category => {
    setSelectedCategory(category);
    setBusinessData(prev => ({
      ...prev,
      category: category.category,
      subcategory: '',
    }));
    setSelectedSubcategory(null);
    setShowCategoryModal(false);
  };

  const handleSubcategorySelect = subcategory => {
    setSelectedSubcategory(subcategory);
    setBusinessData(prev => ({
      ...prev,
      subcategory: subcategory,
    }));
    setShowSubcategoryModal(false);
  };

  const handleImageUpload = () => {
    Alert.alert('Upload Images', 'Choose how you want to add images', [
      {text: 'Camera', onPress: () => console.log('Camera selected')},
      {text: 'Gallery', onPress: () => console.log('Gallery selected')},
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  const filterBusinesses = () => {
    let filtered = [...businesses];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = searchBusinesses(searchQuery);
    }

    // Apply category filter
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(
        business => business.category === selectedFilter,
      );
    }

    // Apply status filter
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(business => {
        switch (selectedStatus) {
          case 'active':
            return business.status === 'active';
          case 'pending':
            return business.status === 'pending';
          case 'featured':
            return business.isFeatured;
          case 'premium':
            return business.isPremium;
          default:
            return true;
        }
      });
    }

    setFilteredBusinesses(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleBusinessPress = business => {
    navigation.navigate('BusinessDetail', {business});
  };

  const handleEditBusiness = business => {
    navigation.navigate('EditListing', {business});
  };

  const handleDeleteBusiness = business => {
    Alert.alert(
      'Delete Business',
      'Are you sure you want to delete this business listing?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setBusinesses(prev => prev.filter(b => b.id !== business.id));
            Alert.alert('Success', 'Business listing deleted successfully');
          },
        },
      ],
    );
  };

  const getStatusColor = status => {
    switch (status) {
      case 'active':
        return theme.colors.success;
      case 'pending':
        return theme.colors.warning;
      case 'suspended':
        return theme.colors.error;
      case 'draft':
        return theme.colors.textSecondary;
      default:
        return theme.colors.textSecondary;
    }
  };

  // ... rest of the component implementation with render methods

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
          Business Listing
        </Text>
      </LinearGradient>

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{translateY: slideAnim}, {scale: scaleAnim}],
          },
        ]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Plan Selection */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Choose Your Plan
            </Text>

            {listingPlans.map(plan => (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.planCard,
                  {
                    backgroundColor:
                      selectedPlan === plan.id
                        ? theme.colors.primaryLight
                        : theme.colors.background,
                    borderColor:
                      selectedPlan === plan.id
                        ? theme.colors.primary
                        : theme.colors.border,
                  },
                ]}
                onPress={() => setSelectedPlan(plan.id)}>
                {plan.badge && (
                  <View
                    style={[
                      styles.planBadge,
                      {backgroundColor: theme.colors.primary},
                    ]}>
                    <Text
                      style={[
                        styles.planBadgeText,
                        {color: theme.colors.textInverse},
                      ]}>
                      {plan.badge}
                    </Text>
                  </View>
                )}

                <View style={styles.planHeader}>
                  <Text style={[styles.planName, {color: theme.colors.text}]}>
                    {plan.name}
                  </Text>
                  <View style={styles.planPricing}>
                    {plan.originalPrice && (
                      <Text
                        style={[
                          styles.originalPrice,
                          {color: theme.colors.textSecondary},
                        ]}>
                        ${plan.originalPrice}
                      </Text>
                    )}
                    <Text
                      style={[styles.planPrice, {color: theme.colors.primary}]}>
                      {plan.price === 0 ? 'FREE' : `$${plan.price}`}
                    </Text>
                    {plan.price > 0 && (
                      <Text
                        style={[
                          styles.planDuration,
                          {color: theme.colors.textSecondary},
                        ]}>
                        /{plan.duration}
                      </Text>
                    )}
                  </View>
                  {plan.savings && (
                    <Text
                      style={[
                        styles.planSavings,
                        {color: theme.colors.success},
                      ]}>
                      {plan.savings}
                    </Text>
                  )}
                </View>

                <View style={styles.planFeatures}>
                  {plan.features.map((feature, index) => (
                    <View key={index} style={styles.featureItem}>
                      <Icon
                        name="check"
                        size={16}
                        color={theme.colors.success}
                      />
                      <Text
                        style={[
                          styles.featureText,
                          {color: theme.colors.text},
                        ]}>
                        {feature}
                      </Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Business Information Form */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Business Information
            </Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Business Name *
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
                value={businessData.name}
                onChangeText={value =>
                  setBusinessData(prev => ({...prev, name: value}))
                }
                placeholder="Enter business name"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Category *
              </Text>
              <TouchableOpacity
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.background,
                    borderColor: theme.colors.border,
                    justifyContent: 'center',
                  },
                ]}
                onPress={() => setShowCategoryModal(true)}>
                <Text
                  style={[
                    styles.inputText,
                    {
                      color: businessData.category
                        ? theme.colors.text
                        : theme.colors.textSecondary,
                    },
                  ]}>
                  {businessData.category || 'Select category'}
                </Text>
                <Icon
                  name="keyboard-arrow-down"
                  size={24}
                  color={theme.colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            {businessData.category && (
              <View style={styles.inputGroup}>
                <Text style={[styles.label, {color: theme.colors.text}]}>
                  Subcategory
                </Text>
                <TouchableOpacity
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.background,
                      borderColor: theme.colors.border,
                      justifyContent: 'center',
                    },
                  ]}
                  onPress={() => setShowSubcategoryModal(true)}>
                  <Text
                    style={[
                      styles.inputText,
                      {
                        color: businessData.subcategory
                          ? theme.colors.text
                          : theme.colors.textSecondary,
                      },
                    ]}>
                    {businessData.subcategory || 'Select subcategory'}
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
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Description
              </Text>
              <TextInput
                style={[
                  styles.textArea,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                value={businessData.description}
                onChangeText={value =>
                  setBusinessData(prev => ({...prev, description: value}))
                }
                placeholder="Describe your business"
                placeholderTextColor={theme.colors.textSecondary}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Address *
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
                value={businessData.address}
                onChangeText={value =>
                  setBusinessData(prev => ({...prev, address: value}))
                }
                placeholder="Enter business address"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Phone Number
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
                value={businessData.phone}
                onChangeText={value =>
                  setBusinessData(prev => ({...prev, phone: value}))
                }
                placeholder="Enter phone number"
                placeholderTextColor={theme.colors.textSecondary}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Email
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
                value={businessData.email}
                onChangeText={value =>
                  setBusinessData(prev => ({...prev, email: value}))
                }
                placeholder="Enter email address"
                placeholderTextColor={theme.colors.textSecondary}
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Website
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
                value={businessData.website}
                onChangeText={value =>
                  setBusinessData(prev => ({...prev, website: value}))
                }
                placeholder="Enter website URL"
                placeholderTextColor={theme.colors.textSecondary}
                keyboardType="url"
              />
            </View>

            <TouchableOpacity
              style={[styles.uploadButton, {borderColor: theme.colors.border}]}
              onPress={handleImageUpload}>
              <Icon
                name="add-photo-alternate"
                size={24}
                color={theme.colors.primary}
              />
              <Text style={[styles.uploadText, {color: theme.colors.primary}]}>
                Add Business Photos
              </Text>
            </TouchableOpacity>
          </View>

          {/* Terms and Conditions */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <View style={styles.termsContainer}>
              <Switch
                value={agreeToTerms}
                onValueChange={setAgreeToTerms}
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primaryLight,
                }}
                thumbColor={
                  agreeToTerms
                    ? theme.colors.primary
                    : theme.colors.textSecondary
                }
              />
              <Text style={[styles.termsText, {color: theme.colors.text}]}>
                I agree to the{' '}
                <Text style={{color: theme.colors.primary}}>
                  Terms and Conditions
                </Text>{' '}
                and{' '}
                <Text style={{color: theme.colors.primary}}>
                  Privacy Policy
                </Text>
              </Text>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              {
                backgroundColor: agreeToTerms
                  ? theme.colors.primary
                  : theme.colors.border,
                opacity: isProcessing ? 0.7 : 1,
              },
            ]}
            onPress={handlePayment}
            disabled={!agreeToTerms || isProcessing}>
            <Text
              style={[
                styles.submitButtonText,
                {
                  color: agreeToTerms
                    ? theme.colors.textInverse
                    : theme.colors.textSecondary,
                },
              ]}>
              {isProcessing ? 'Processing...' : 'Create Listing'}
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
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.padding,
    paddingTop: SIZES.padding * 1.5,
  },
  backButton: {
    marginRight: SIZES.padding,
  },
  headerTitle: {
    flex: 1,
    fontSize: SIZES.h2,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
  },
  section: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginVertical: SIZES.base,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    marginBottom: SIZES.padding,
  },
  planCard: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    borderWidth: 2,
    position: 'relative',
  },
  planBadge: {
    position: 'absolute',
    top: -8,
    right: SIZES.padding,
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.base / 2,
    borderRadius: SIZES.radius / 2,
  },
  planBadgeText: {
    fontSize: SIZES.caption,
    fontWeight: 'bold',
  },
  planHeader: {
    marginBottom: SIZES.padding,
  },
  planName: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    marginBottom: SIZES.base,
  },
  planPricing: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base / 2,
  },
  originalPrice: {
    fontSize: SIZES.body4,
    textDecorationLine: 'line-through',
    marginRight: SIZES.base,
  },
  planPrice: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
  },
  planDuration: {
    fontSize: SIZES.body3,
    marginLeft: SIZES.base / 2,
  },
  planSavings: {
    fontSize: SIZES.body4,
    fontWeight: '600',
  },
  planFeatures: {
    marginTop: SIZES.base,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base / 2,
  },
  featureText: {
    fontSize: SIZES.body4,
    marginLeft: SIZES.base,
    flex: 1,
  },
  inputGroup: {
    marginBottom: SIZES.padding,
  },
  label: {
    fontSize: SIZES.body3,
    fontWeight: '600',
    marginBottom: SIZES.base,
  },
  input: {
    borderWidth: 1,
    borderRadius: SIZES.radius,
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base,
    fontSize: SIZES.body3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: {
    fontSize: SIZES.body3,
    flex: 1,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: SIZES.radius,
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base,
    fontSize: SIZES.body3,
    textAlignVertical: 'top',
    minHeight: 100,
  },
  uploadButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: SIZES.radius,
    paddingVertical: SIZES.padding * 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SIZES.padding,
  },
  uploadText: {
    fontSize: SIZES.body3,
    fontWeight: '600',
    marginTop: SIZES.base,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsText: {
    fontSize: SIZES.body4,
    marginLeft: SIZES.padding,
    flex: 1,
  },
  submitButton: {
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginVertical: SIZES.padding * 2,
  },
  submitButtonText: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
  },
});

export default BusinessListingScreen;
