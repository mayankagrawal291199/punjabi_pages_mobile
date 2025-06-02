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
  Easing,
  Modal,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {
  COLORS,
  SIZES,
  SHADOWS,
  ANIMATIONS,
  TYPESIZES,
} from '../constants/theme';
import {
  categories,
  getCategoryById,
  getSubcategoriesByCategoryId,
} from '../constants/categories';

const AddListingScreen = ({navigation}) => {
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

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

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
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields (Name, Category, Address)',
      );
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);

      if (selectedPlan !== 'basic') {
        Alert.alert(
          '🎉 Payment Successful!',
          `Your ${
            listingPlans.find(p => p.id === selectedPlan)?.name
          } subscription is now active!
          
Your business listing will be reviewed and published within 2-4 hours.

Thank you for joining Punjabi Pages community.`,
          [{text: 'OK', onPress: () => navigation.navigate('BusinessListing')}],
        );
      }
    }, 2000);
  };

  const handleFreeListing = () => {
    if (!businessData.name || !businessData.category || !businessData.address) {
      Alert.alert(
        'Missing Information',
        'Please fill in all required fields (Name, Category, Address)',
      );
      return;
    }

    Alert.alert(
      '✅ Free Listing Submitted!',
      'Your basic listing has been submitted successfully. It will be reviewed and published within 24-48 hours.',
      [{text: 'OK', onPress: () => navigation.navigate('BusinessListing')}],
    );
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
        {text: 'Camera', onPress: () => console.log('Camera selected')},
        {text: 'Gallery', onPress: () => console.log('Gallery selected')},
        {text: 'Cancel', style: 'cancel'},
      ],
    );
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
            data={categories}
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
            data={
              selectedCategory
                ? getSubcategoriesByCategoryId(selectedCategory.id)
                : []
            }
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

      {/* Header */}
      <View style={[styles.header, {backgroundColor: theme.colors.surface}]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
          Add Your Business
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
                onPress={() => setShowCategoryModal(true)}>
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
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="Enter your website URL"
                placeholderTextColor={theme.colors.textSecondary}
                value={businessData.website}
                onChangeText={text =>
                  setBusinessData(prev => ({...prev, website: text}))
                }
                keyboardType="url"
                autoCapitalize="none"
              />
            </View>

            <TouchableOpacity
              style={[
                styles.imageUploadButton,
                {borderColor: theme.colors.border},
              ]}
              onPress={handleImageUpload}>
              <Icon name="add-a-photo" size={32} color={theme.colors.primary} />
              <Text
                style={[styles.imageUploadText, {color: theme.colors.text}]}>
                Add Business Photos
              </Text>
              <Text
                style={[
                  styles.imageUploadSubtext,
                  {color: theme.colors.textSecondary},
                ]}>
                Upload photos to showcase your business
              </Text>
            </TouchableOpacity>
          </View>

          {/* Listing Plans Section */}
          <View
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
          </View>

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
            {selectedPlan === 'basic' ? (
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
                <Text style={styles.submitButtonText}>Submit Free Listing</Text>
              </TouchableOpacity>
            ) : (
              <LinearGradient
                colors={
                  agreeToTerms
                    ? theme.colors.gradientPrimary
                    : [theme.colors.textSecondary, theme.colors.textSecondary]
                }
                style={[
                  styles.submitButton,
                  {opacity: agreeToTerms ? 1 : 0.6},
                ]}>
                <TouchableOpacity
                  style={styles.submitButtonContent}
                  onPress={handlePayment}
                  disabled={!agreeToTerms || isProcessing}>
                  {isProcessing ? (
                    <View style={styles.processingContainer}>
                      <Text style={styles.submitButtonText}>Processing...</Text>
                    </View>
                  ) : (
                    <>
                      <Text style={styles.submitButtonText}>
                        Continue to Payment
                      </Text>
                      <Text style={styles.submitButtonSubtext}>
                        ${listingPlans.find(p => p.id === selectedPlan)?.price}/
                        {
                          listingPlans.find(p => p.id === selectedPlan)
                            ?.duration
                        }
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </LinearGradient>
            )}
          </View>
        </ScrollView>
      </Animated.View>

      {renderCategoryModal()}
      {renderSubcategoryModal()}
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
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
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
    justifyContent: 'flex-end',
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
});

export default AddListingScreen;
