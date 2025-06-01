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
import { categories, Category, SubCategory, getCategoryById, getSubcategoriesByCategoryId } from '../constants/categories';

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
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showSubcategoryModal, setShowSubcategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<SubCategory | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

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
  }, []);

  const handlePayment = async () => {
    if (!businessData.name || !businessData.category || !businessData.address) {
      Alert.alert('Missing Information', 'Please fill in all required fields (Name, Category, Address)');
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
    if (!businessData.name || !businessData.category || !businessData.address) {
      Alert.alert('Missing Information', 'Please fill in all required fields (Name, Category, Address)');
      return;
    }

    Alert.alert(
      '✅ Free Listing Submitted!',
      'Your basic listing has been submitted successfully. It will be reviewed and published within 24-48 hours.',
      [{ text: 'OK', onPress: () => navigation.navigate('BusinessListing') }]
    );
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setBusinessData(prev => ({ ...prev, category: category.name, subcategory: '' }));
    setSelectedSubcategory(null);
    setShowCategoryModal(false);
  };

  const handleSubcategorySelect = (subcategory: SubCategory) => {
    setSelectedSubcategory(subcategory);
    setBusinessData(prev => ({ ...prev, subcategory: subcategory.name }));
    setShowSubcategoryModal(false);
  };

  const handleImageUpload = () => {
    Alert.alert(
      'Add Photos',
      'Choose how you want to add photos',
      [
        { text: 'Camera', onPress: () => console.log('Camera selected') },
        { text: 'Gallery', onPress: () => console.log('Gallery selected') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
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
          
          <FlatList
            data={categories}
            keyExtractor={(item) => item.id}
            style={styles.categoryModalList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.categoryModalItem}
                onPress={() => handleCategorySelect(item)}
              >
                <View style={[styles.categoryModalIcon, { backgroundColor: `${item.color}20` }]}>
                  <Icon name={item.icon} size={TYPESIZES.iconLarge} color={item.color} />
                </View>
                <View style={styles.categoryModalInfo}>
                  <Text style={[styles.categoryModalName, { color: theme.colors.text }]}>{item.name}</Text>
                  <Text style={[styles.categoryModalDesc, { color: theme.colors.textSecondary }]}>{item.description}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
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
            data={selectedCategory ? getSubcategoriesByCategoryId(selectedCategory.id) : []}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.subcategoryModalItem}
                onPress={() => handleSubcategorySelect(item)}
              >
                <Text style={[styles.subcategoryModalName, { color: theme.colors.text }]}>{item.name}</Text>
                <Icon name="chevron-right" size={TYPESIZES.iconMedium} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            )}
          />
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
});

export default AddListingScreen; 