import React, { useState, useRef, useEffect } from 'react';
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
import { COLORS, SIZES, SHADOWS, ANIMATIONS, TYPESIZES } from '../constants/theme';
import { useTheme } from '../contexts/ThemeContext';
import { businessListings, searchBusinesses, Business } from '../constants/businessData';
import Request from '../api/Request';

interface BusinessListingScreenProps {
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

interface APICategory {
  category: string;
  subcategories: string[];
}

const BusinessListingScreen: React.FC<BusinessListingScreenProps> = ({ navigation }) => {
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
  const [selectedCategory, setSelectedCategory] = useState<APICategory | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<APICategory[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [businesses, setBusinesses] = useState<Business[]>(businessListings);
  const [filteredBusinesses, setFilteredBusinesses] = useState<Business[]>([]);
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
    
    // Fetch categories from API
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

  const handlePayment = async () => {
    if (!agreeToTerms) {
      Alert.alert('Terms Required', 'Please agree to the terms and conditions');
      return;
    }

    if (!businessData.name || !businessData.category || !businessData.address) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    const selectedPlanData = listingPlans.find(plan => plan.id === selectedPlan);
    if (!selectedPlanData || selectedPlanData.price === 0) {
      handleFreeListing();
      return;
    }

    setIsProcessing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      Alert.alert(
        'Payment Simulation',
        `This is a demo app. In production, Stripe payment would process $${selectedPlanData.price}/${selectedPlanData.duration} for ${selectedPlanData.name}.

Your business will be featured prominently and gain maximum visibility in the Punjabi community.`,
        [
          {
            text: 'Continue',
            onPress: () => {
              Alert.alert(
                '🎉 Listing Activated!',
                `Congratulations! Your ${selectedPlanData.name} is now active.

✅ Your business will be reviewed within 2-4 hours
✅ You'll receive an email confirmation
✅ Start receiving customer inquiries soon!

Thank you for joining Punjabi Pages community.`,
                [{ text: 'OK', onPress: () => navigation.navigate('BusinessDetail', { business: businesses[0] })}]
              );
            }
          }
        ]
      );

    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFreeListing = () => {
    Alert.alert(
      '✅ Free Listing Submitted!',
      'Your basic listing has been submitted successfully. It will be reviewed and published within 24-48 hours.',
      [{ text: 'OK', onPress: () => navigation.navigate('BusinessDetail', { business: businesses[0] })}]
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
      'Upload Images',
      'Image upload functionality will be implemented with camera and gallery access in production version.',
      [{ text: 'OK' }]
    );
  };

  const filterBusinesses = () => {
    let filtered = [...businessListings];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = searchBusinesses(searchQuery);
    }

    // Apply type filter
    if (selectedFilter !== 'all') {
      switch (selectedFilter) {
        case 'featured':
          filtered = filtered.filter(b => b.isFeatured);
          break;
        case 'verified':
          filtered = filtered.filter(b => b.isVerified);
          break;
        case 'premium':
          filtered = filtered.filter(b => b.isPremium);
          break;
      }
    }

    // Apply status filter
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(b => b.status === selectedStatus);
    }

    setBusinesses(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await filterBusinesses();
    setRefreshing(false);
  };

  const handleBusinessPress = (business: Business) => {
    navigation.navigate('BusinessDetail', { business });
  };

  const handleEditBusiness = (business: Business) => {
    // Navigate to edit screen or show edit modal
    Alert.alert(
      'Edit Business',
      `Edit ${business.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Edit', onPress: () => console.log('Edit business:', business.id) },
      ]
    );
  };

  const handleDeleteBusiness = (business: Business) => {
    Alert.alert(
      'Delete Business',
      `Are you sure you want to delete ${business.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            // Remove from local state (in real app, would call API)
            setBusinesses(prev => prev.filter(b => b.id !== business.id));
          }
        },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return theme.colors.success;
      case 'pending':
        return theme.colors.warning;
      case 'suspended':
        return theme.colors.error;
      default:
        return theme.colors.textSecondary;
    }
  };

  const renderPlanCard = (plan: ListingPlan) => {
    const isSelected = selectedPlan === plan.id;
    
    return (
      <Animated.View
        key={plan.id}
        style={[
          styles.planCard,
          isSelected && styles.selectedPlanCard,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {(plan.popular || plan.recommended) && (
          <View style={[styles.planBadge, { backgroundColor: plan.popular ? COLORS.secondary : COLORS.success }]}>
            <Text style={styles.planBadgeText}>{plan.badge}</Text>
          </View>
        )}
        
        <TouchableOpacity
          style={styles.planContent}
          onPress={() => setSelectedPlan(plan.id)}
        >
          <LinearGradient
            colors={plan.color}
            style={styles.planHeader}
          >
            <Text style={styles.planName}>{plan.name}</Text>
            
            <View style={styles.priceContainer}>
              {plan.price === 0 ? (
                <Text style={styles.freeText}>FREE</Text>
              ) : (
                <View style={styles.pricingInfo}>
                  {plan.originalPrice && (
                    <Text style={styles.originalPrice}>${plan.originalPrice}</Text>
                  )}
                  <View style={styles.currentPriceRow}>
                    <Text style={styles.currency}>$</Text>
                    <Text style={styles.price}>{plan.price}</Text>
                    <Text style={styles.duration}>/{plan.duration}</Text>
                  </View>
                  {plan.savings && (
                    <Text style={styles.savings}>{plan.savings}</Text>
                  )}
                </View>
              )}
            </View>
          </LinearGradient>
          
          <View style={styles.featuresContainer}>
            {plan.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Icon 
                  name="check-circle" 
                  size={SIZES.iconSmall} 
                  color={isSelected ? COLORS.secondary : COLORS.primary} 
                />
                <Text style={[styles.featureText, isSelected && styles.selectedFeatureText]}>
                  {feature}
                </Text>
              </View>
            ))}
          </View>
          
          {isSelected && (
            <View style={styles.selectedIndicator}>
              <Icon name="radio-button-checked" size={SIZES.iconMedium} color={COLORS.secondary} />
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
      onRequestClose={() => setShowCategoryModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.background }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Select Category</Text>
            <TouchableOpacity onPress={() => setShowCategoryModal(false)}>
              <Icon name="close" size={SIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          {isLoadingCategories ? (
            <View style={styles.loadingContainer}>
              <Text style={[styles.loadingText, { color: theme.colors.text }]}>
                Loading categories...
              </Text>
            </View>
          ) : (
            <FlatList
              data={categories}
              keyExtractor={(item) => item.category}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.categoryModalItem}
                  onPress={() => handleCategorySelect(item)}
                >
                  <View style={[styles.categoryModalIcon, { backgroundColor: `${COLORS.primary}20` }]}>
                    <Icon name="category" size={SIZES.iconMedium} color={COLORS.primary} />
                  </View>
                  <View style={styles.categoryModalInfo}>
                    <Text style={[styles.categoryModalName, { color: theme.colors.text }]}>{item.category}</Text>
                    <Text style={[styles.categoryModalDesc, { color: theme.colors.textSecondary }]}>
                      {item.subcategories.length} subcategories
                    </Text>
                  </View>
                  <Icon name="chevron-right" size={SIZES.iconMedium} color={COLORS.gray} />
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </Modal>
  );

  const renderSubcategoryModal = () => (
    <Modal
      visible={showSubcategoryModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowSubcategoryModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.background }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Select Subcategory</Text>
            <TouchableOpacity onPress={() => setShowSubcategoryModal(false)}>
              <Icon name="close" size={SIZES.iconLarge} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={selectedCategory?.subcategories || []}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.subcategoryModalItem}
                onPress={() => handleSubcategorySelect(item)}
              >
                <Text style={[styles.subcategoryModalName, { color: theme.colors.text }]}>{item}</Text>
                <Icon name="chevron-right" size={SIZES.iconMedium} color={COLORS.gray} />
              </TouchableOpacity>
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </Modal>
  );

  const renderBusinessCard = (item: Business, index: number) => (
    <View key={index} style={[styles.businessCard, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.businessContent}>
        <Image 
          source={{ uri: item.images && item.images.length > 0 ? item.images[0] : item.image }} 
          style={styles.businessImage} 
        />
        <View style={styles.businessInfo}>
          <View style={styles.businessHeader}>
            <Text style={[styles.businessName, { color: theme.colors.text }]} numberOfLines={1}>
              {item.name}
            </Text>
            <View style={styles.businessActions}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => handleEditBusiness(item)}
              >
                <Icon name="edit" size={16} color={theme.colors.textInverse} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.colors.error }]}
                onPress={() => handleDeleteBusiness(item)}
              >
                <Icon name="delete" size={16} color={theme.colors.textInverse} />
              </TouchableOpacity>
            </View>
          </View>
          
          <Text style={[styles.businessCategory, { color: theme.colors.textSecondary }]}>
            {item.category} • {item.subcategory}
          </Text>
          
          <View style={styles.businessLocation}>
            <Icon name="location-on" size={14} color={theme.colors.textSecondary} />
            <Text style={[styles.locationText, { color: theme.colors.textSecondary }]} numberOfLines={1}>
              {item.address}
            </Text>
          </View>
          
          <View style={styles.businessMeta}>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={14} color={theme.colors.warning} />
              <Text style={[styles.rating, { color: theme.colors.text }]}>
                {item.rating}
              </Text>
              <Text style={[styles.reviews, { color: theme.colors.textSecondary }]}>
                ({item.reviewCount})
              </Text>
            </View>
            
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                <Text style={[styles.statusText, { color: theme.colors.textInverse }]}>
                  {item.status}
                </Text>
              </View>
            </View>
          </View>
          
          {item.description && (
            <Text style={[styles.businessDescription, { color: theme.colors.textSecondary }]} numberOfLines={2}>
              {item.description}
            </Text>
          )}
          
          <View style={styles.cardFooter}>
            <Text style={[styles.dateAdded, { color: theme.colors.textTertiary }]}>
              Added {new Date(item.createdAt || item.dateAdded).toLocaleDateString()}
            </Text>
            <View style={styles.businessBadges}>
              {item.featured && (
                <View style={[styles.badge, { backgroundColor: theme.colors.warning }]}>
                  <Text style={[styles.badgeText, { color: theme.colors.textInverse }]}>
                    Featured
                  </Text>
                </View>
              )}
              {item.verified && (
                <View style={[styles.badge, { backgroundColor: theme.colors.success }]}>
                  <Text style={[styles.badgeText, { color: theme.colors.textInverse }]}>
                    Verified
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  const renderFilterModal = () => (
    <Modal
      visible={showFilterModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilterModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Filter Businesses</Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.filterOptions}>
            {['all', 'active', 'pending', 'suspended'].map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterOption,
                  {
                    backgroundColor: selectedStatus === filter
                      ? theme.colors.primary
                      : theme.colors.background,
                  },
                ]}
                onPress={() => {
                  setSelectedStatus(filter);
                  setShowFilterModal(false);
                }}
              >
                <Text
                  style={[
                    styles.filterOptionText,
                    {
                      color: selectedStatus === filter
                        ? theme.colors.textInverse
                        : theme.colors.text,
                    },
                  ]}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );

  const getStatsData = () => {
    const total = businessListings.length;
    const active = businessListings.filter(b => b.status === 'active').length;
    const pending = businessListings.filter(b => b.status === 'pending').length;
    const featured = businessListings.filter(b => b.isFeatured).length;

    return { total, active, pending, featured };
  };

  const stats = getStatsData();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.background === '#121212' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.primary}
      />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Business Listings
        </Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.navigate('AddListing')}>
          <Icon name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Stats Dashboard */}
      <View style={[styles.statsContainer, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: theme.colors.primary }]}>{stats.total}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: theme.colors.success }]}>{stats.active}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Active</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: theme.colors.warning }]}>{stats.pending}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Pending</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: theme.colors.accent }]}>{stats.featured}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Featured</Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: theme.colors.surface }]}>
        <View style={[styles.searchBar, { backgroundColor: theme.colors.background }]}>
          <Icon name="search" size={20} color={theme.colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.colors.text }]}
            placeholder="Search businesses..."
            placeholderTextColor={theme.colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['all', 'active', 'pending', 'suspended'].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                {
                  backgroundColor: selectedStatus === filter
                    ? theme.colors.primary 
                    : theme.colors.surface
                }
              ]}
              onPress={() => setSelectedStatus(filter)}>
              <Text style={[
                styles.filterText,
                {
                  color: selectedStatus === filter
                    ? '#FFFFFF' 
                    : theme.colors.text
                }
              ]}>
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Business List */}
      <ScrollView
        style={styles.businessList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.businessListContent}>
        
        {businesses.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="business" size={64} color={theme.colors.textSecondary} />
            <Text style={[styles.emptyStateText, { color: theme.colors.textSecondary }]}>
              No businesses found
            </Text>
            <Text style={[styles.emptyStateSubtext, { color: theme.colors.textTertiary }]}>
              Try adjusting your search or filters
            </Text>
          </View>
        ) : (
          businesses.map(renderBusinessCard)
        )}
      </ScrollView>

      {renderFilterModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + SIZES.medium : TYPESIZES.extraLarge,
    paddingBottom: SIZES.medium,
    paddingHorizontal: SIZES.medium,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Plan card styles
  planCard: {
    marginBottom: SIZES.medium,
    borderRadius: SIZES.radiusLarge,
    backgroundColor: COLORS.white,
    ...SHADOWS.card,
  },
  selectedPlanCard: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  planBadge: {
    position: 'absolute',
    top: -8,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  planBadgeText: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    fontWeight: 'bold',
  },
  planContent: {
    overflow: 'hidden',
    borderRadius: SIZES.radiusLarge,
  },
  planHeader: {
    padding: SIZES.large,
    alignItems: 'center',
  },
  planName: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.small,
  },
  priceContainer: {
    alignItems: 'center',
  },
  freeText: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  pricingInfo: {
    alignItems: 'center',
  },
  originalPrice: {
    fontSize: SIZES.body2,
    color: COLORS.white,
    textDecorationLine: 'line-through',
    opacity: 0.8,
  },
  currentPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  currency: {
    fontSize: SIZES.h4,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  price: {
    fontSize: SIZES.h1,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  duration: {
    fontSize: SIZES.body1,
    color: COLORS.white,
    marginLeft: 4,
  },
  savings: {
    fontSize: SIZES.caption,
    color: COLORS.white,
    marginTop: 4,
    opacity: 0.9,
  },
  featuresContainer: {
    padding: SIZES.large,
    backgroundColor: COLORS.white,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.small,
  },
  featureText: {
    fontSize: SIZES.body2,
    color: COLORS.text,
    marginLeft: SIZES.small,
    flex: 1,
  },
  selectedFeatureText: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  selectedIndicator: {
    position: 'absolute',
    top: SIZES.medium,
    right: SIZES.medium,
  },
  
  // Modal styles
  categoryModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.medium,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoryModalIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SIZES.medium,
  },
  categoryModalInfo: {
    flex: 1,
  },
  categoryModalName: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    color: COLORS.text,
  },
  categoryModalDesc: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  categoryModalList: {
    maxHeight: 400,
  },
  subcategoryModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.medium,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  subcategoryModalName: {
    fontSize: SIZES.body1,
    color: COLORS.text,
  },
  
  // Business card styles
  businessContent: {
    flexDirection: 'row',
  },
  
  searchContainer: {
    flexDirection: 'row',
    padding: SIZES.medium,
    gap: SIZES.small,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.small,
    borderRadius: SIZES.radiusMedium,
    gap: SIZES.small,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.body1,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: SIZES.radiusMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.small,
    marginHorizontal: SIZES.medium,
    borderRadius: SIZES.radiusMedium,
    marginBottom: SIZES.medium,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: SIZES.caption,
    marginTop: SIZES.xs,
  },
  listContainer: {
    padding: SIZES.medium,
  },
  businessCard: {
    borderRadius: SIZES.radiusMedium,
    padding: SIZES.medium,
    marginBottom: SIZES.medium,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: SIZES.small,
  },
  businessImage: {
    width: 60,
    height: 60,
    borderRadius: SIZES.radiusMedium,
    marginRight: SIZES.medium,
  },
  businessInfo: {
    flex: 1,
  },
  businessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SIZES.xs,
  },
  businessName: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    flex: 1,
  },
  businessActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
  },
  businessCategory: {
    fontSize: SIZES.body2,
    marginBottom: SIZES.xs,
  },
  businessLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
    marginBottom: SIZES.xs,
  },
  locationText: {
    fontSize: SIZES.caption,
  },
  businessMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
    marginBottom: SIZES.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
  },
  rating: {
    fontSize: SIZES.caption,
  },
  reviews: {
    fontSize: SIZES.caption,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
  },
  statusBadge: {
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.large,
    borderRadius: SIZES.radiusMedium,
    alignItems: 'center',
  },
  statusText: {
    fontSize: SIZES.body1,
    fontWeight: '500',
  },
  businessBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
  },
  badge: {
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.large,
    borderRadius: SIZES.radiusMedium,
    alignItems: 'center',
  },
  badgeText: {
    fontSize: SIZES.body1,
    fontWeight: '500',
  },
  businessDescription: {
    fontSize: SIZES.body2,
    lineHeight: 20,
    marginBottom: SIZES.medium,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateAdded: {
    fontSize: SIZES.caption,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: SIZES.small,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: SIZES.radiusLarge,
    borderTopRightRadius: SIZES.radiusLarge,
    padding: SIZES.large,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.large,
  },
  modalTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
  },
  filterOptions: {
    gap: SIZES.small,
  },
  filterOption: {
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.large,
    borderRadius: SIZES.radiusMedium,
    alignItems: 'center',
  },
  filterOptionText: {
    fontSize: SIZES.body1,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: TYPESIZES.extraLarge,
  },
  emptyText: {
    fontSize: SIZES.h4,
    marginTop: SIZES.medium,
    marginBottom: SIZES.large,
  },
  addBusinessButton: {
    paddingHorizontal: SIZES.large,
    paddingVertical: SIZES.medium,
    borderRadius: SIZES.radiusMedium,
  },
  addBusinessText: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.medium,
    borderRadius: SIZES.radiusMedium,
  },
  filtersContainer: {
    padding: SIZES.medium,
  },
  filterText: {
    fontSize: SIZES.body1,
    fontWeight: '500',
  },
  businessList: {
    flex: 1,
  },
  businessListContent: {
    padding: SIZES.medium,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    fontSize: SIZES.h4,
    marginTop: SIZES.medium,
    marginBottom: SIZES.large,
  },
  emptyStateSubtext: {
    fontSize: SIZES.body2,
    color: COLORS.textTertiary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
  },
});

export default BusinessListingScreen; 