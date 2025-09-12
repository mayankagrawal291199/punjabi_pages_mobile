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
  Image,
  Dimensions,
  Animated,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {businessListings, featuredBusinesses} from '../constants/businessData';
import {COLORS} from '../utils/AppManager';
import Request from '../api/Request';

const {width: screenWidth} = Dimensions.get('window');

// Fallback categories in case API fails
const fallbackCategories = [
  {id: '1', name: 'Food', icon: 'restaurant'},
  {id: '2', name: 'Services', icon: 'build'},
  {id: '3', name: 'Clothing', icon: 'checkroom'},
  {id: '4', name: 'Beauty', icon: 'face'},
  {id: '5', name: 'Health', icon: 'local-hospital'},
  {id: '6', name: 'Legal', icon: 'gavel'},
  {id: '7', name: 'Fitness', icon: 'fitness-center'},
  {id: '8', name: 'Community', icon: 'people'},
];

const BusinessCard = ({
  business,
  index,
  navigation,
  isFavorited,
  onToggleFavorite,
}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  console.log('businessbusiness', business);
  // Add comprehensive data validation to prevent rendering objects as React children
  if (!business || typeof business !== 'object' || !business.id) {
    console.warn('Invalid business data passed to BusinessCard:', business);
    return null;
  }
  console.log('businessbusiness', business?.name);

  // Ensure all required properties exist and are of correct type with fallbacks
  const safeBusiness = {
    id: String(business.id || ''),
    name: String(business.name || 'Unknown Business'),
    description: String(business.description || 'No description available'),
    category: String(business.category || 'Unknown'),
    subcategory: String(business.subcategory || 'Unknown'),
    city: String(business.city || 'Unknown'),
    address: String(business.address || 'Address not available'),
    country: String(business.country || 'Unknown'),
    postalCode: String(business.postalCode || ''),
    phone: String(business.phone || 'Phone not available'),
    email: String(business.email || 'Email not available'),
    website: String(business.website || ''),
    rating:
      typeof business.rating === 'number' && !isNaN(business.rating)
        ? business.rating
        : 0,
    reviewCount:
      typeof business.reviewCount === 'number' && !isNaN(business.reviewCount)
        ? business.reviewCount
        : 0,
    price: String(business.price || '$'),
    image: String(business.image || 'https://via.placeholder.com/400x300'),
    features: Array.isArray(business.features)
      ? business.features.filter(f => typeof f === 'string')
      : [],
    gallery: Array.isArray(business.gallery)
      ? business.gallery.filter(g => typeof g === 'string')
      : [String(business.image || 'https://via.placeholder.com/400x300')],
    services: Array.isArray(business.services)
      ? business.services.filter(s => typeof s === 'string')
      : [],
    isPremium: Boolean(business.isPremium),
    isVerified: Boolean(business.isVerified),
    isFeatured: Boolean(business.isFeatured),
    isFavorite: Boolean(business.isFavorite),
    status: business.status || 'active',
    dateAdded: String(
      business.dateAdded || new Date().toISOString().split('T')[0],
    ),
    hours: business.hours || {
      monday: '9:00 AM - 6:00 PM',
      tuesday: '9:00 AM - 6:00 PM',
      wednesday: '9:00 AM - 6:00 PM',
      thursday: '9:00 AM - 6:00 PM',
      friday: '9:00 AM - 6:00 PM',
      saturday: '10:00 AM - 4:00 PM',
      sunday: 'Closed',
    },
    owner: business.owner || {
      name: 'Owner information not available',
      phone: 'Phone not available',
      email: 'Email not available',
    },
    socialMedia: business.socialMedia || {},
    reviewsList: [], // Always pass empty array to prevent object rendering issues
  };

  useEffect(() => {
    const delay = index * 100;
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleBusinessPress = () => {
    navigation.navigate('BusinessDetail', {business: safeBusiness});
  };
  console.log('{safeBusiness.name{safeBusiness.name', safeBusiness.name);

  return (
    <Animated.View
      style={[
        styles.businessCard,
        {
          backgroundColor: theme.colors.surface,
          opacity: fadeAnim,
          // transform: [{translateY: slideAnim}],
        },
      ]}>
      <TouchableOpacity onPress={handleBusinessPress}>
        <Image
          source={{uri: safeBusiness.image}}
          style={styles.businessImage}
        />

        <View style={styles.businessBadges}>
          {/* {safeBusiness.isPremium && ( */}
          <View style={[styles.badge, {backgroundColor: theme.colors.warning}]}>
            <Icon name="star" size={12} color="#FFFFFF" />
            <Text style={styles.badgeText}>Premium</Text>
          </View>
          <View style={[styles.badge, {backgroundColor: theme.colors.success}]}>
            <Icon name="verified" size={12} color="#FFFFFF" />
            <Text style={styles.badgeText}>Verified</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => onToggleFavorite(safeBusiness.id)}>
          <Icon
            name={isFavorited ? 'favorite' : 'favorite-border'}
            size={20}
            color={theme.colors.error}
          />
        </TouchableOpacity>

        <View style={styles.businessInfo}>
          <Text
            style={[styles.businessName, {color: theme.colors.text}]}
            numberOfLines={2}>
            {safeBusiness.name}
          </Text>
          {console.log('Business Card Data:', safeBusiness)}
          <Text style={[styles.businessCategory, {color: theme.colors.text}]}>
            {safeBusiness.category} - {safeBusiness.subcategory}
          </Text>
          <Text
            style={[styles.businessDescription, {color: theme.colors.text}]}
            numberOfLines={2}>
            {safeBusiness.description}
          </Text>

          <View style={styles.locationContainer}>
            <Icon name="location-on" size={14} color="#CCCCCC" />
            <Text
              style={[styles.locationText, {color: theme.colors.text}]}
              numberOfLines={1}>
              {safeBusiness.city}
            </Text>
          </View>

          {/* <View style={styles.ratingContainer}>
            <Icon name="star" size={16} color="#FFD700" />
            <Text style={[styles.rating, {color: '#FFFFFF'}]}>
              {safeBusiness.rating ? safeBusiness.rating.toFixed(1) : '0.0'}
            </Text>
            <Text style={[styles.reviews, {color: '#CCCCCC'}]}>
              ({safeBusiness.reviewCount || 0} reviews)
            </Text>
            <Text style={[styles.price, {color: '#FF6B35'}]}>
              {safeBusiness.price}
            </Text>
          </View> */}

          <View style={styles.tagsContainer}>
            {safeBusiness.features.slice(0, 2).map((feature, idx) => (
              <View
                key={idx}
                style={[styles.tag, {backgroundColor: '#1867B2'}]}>
                <Text style={[styles.tagText, {color: COLORS.white}]}>
                  {String(feature)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const CategoryItem = ({category, index, navigation}) => {
  const {theme} = useTheme();
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      delay: index * 100,
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCategoryPress = () => {
    // Handle both API categories and fallback categories
    if (category.category) {
      console.log('categorycategory', category);

      // API category
      navigation.navigate('CategoryDetail', {
        category: category.category,
        subcategories: category.subcategories,
      });
    } else {
      // Fallback category
      navigation.navigate('CategoryDetail', {category});
    }
  };

  // Get category name and icon
  const categoryName = category.category || category.name;
  const categoryIcon = category.icon || 'category';

  return (
    <Animated.View
      style={[
        styles.categoryItem,
        {
          transform: [{scale: scaleAnim}],
        },
      ]}>
      <TouchableOpacity activeOpacity={0.8} onPress={handleCategoryPress}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.categoryIcon}>
          <Icon name={categoryIcon} size={24} color="#FFFFFF" />
        </LinearGradient>
        <Text
          style={[styles.categoryText, {color: theme.colors.text}]}
          numberOfLines={2}>
          {categoryName}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const EnhancedHomeScreen = ({navigation}) => {
  const {theme} = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [businesses, setBusinesses] = useState(featuredBusinesses);
  const [isLoadingFeatured, setIsLoadingFeatured] = useState(true);
  const [favorites, setFavorites] = useState(new Set());
  const headerAnim = useRef(new Animated.Value(-100)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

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
        // Use fallback categories if API fails
        setCategories(fallbackCategories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Use fallback categories if API fails
      setCategories(fallbackCategories);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  // Fetch featured businesses from API
  const fetchFeaturedBusinesses = async () => {
    setIsLoadingFeatured(true);
    try {
      const response = await Request.get('businesses/feature');
      console.log('Featured businesses response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message ||
            'Failed to load featured businesses. Please try again.',
        );
        return;
      }

      if (response && response.data) {
        // Transform API data to match our business card structure
        const transformedBusinesses = response.data.map(business => {
          const transformed = {
            id: business._id || business.id || String(Math.random()),
            name: business.businessName || business.name || 'Unknown Business',
            description: business.description || 'No description available',
            category: business.category || 'Unknown',
            subcategory:
              business.subCategory || business.subcategory || 'Unknown',
            city: business.address?.suburb || business.city || 'Unknown',
            address:
              business.address?.street ||
              business.address ||
              'Address not available',
            country: business.address?.state || business.country || 'Unknown',
            postalCode: business.address?.postcode || business.postalCode || '',
            phone: business.phone || 'Phone not available',
            email: business.email || 'Email not available',
            website: business.website || '',
            rating: business.rating || 0,
            reviewCount: business.reviewCount || 0,
            price: business.price || '$',
            image:
              business.logoUrl ||
              business.image ||
              'https://via.placeholder.com/400x300',
            features: business.keywords || business.features || [],
            gallery: business.gallery || [],
            services: business.services || [],
            isPremium: business.isPremium || false,
            isVerified: business.isVerified || false,
            isFavorite: business.isFavorite || false,
            isFeatured: business.isFeature || business.isFeatured || true,
            status: business.status || 'active',
            dateAdded:
              business.createdAt || new Date().toISOString().split('T')[0],
            hours: business.hours || {
              monday: '9:00 AM - 6:00 PM',
              tuesday: '9:00 AM - 6:00 PM',
              wednesday: '9:00 AM - 6:00 PM',
              thursday: '9:00 AM - 6:00 PM',
              friday: '9:00 AM - 6:00 PM',
              saturday: '10:00 AM - 4:00 PM',
              sunday: 'Closed',
            },
            owner: business.owner || {
              name: business.contactPerson || 'Owner information not available',
              phone: business.phone || 'Phone not available',
              email: business.email || 'Email not available',
            },
          };
          console.log('Transformed business:', transformed);
          return transformed;
        });
        setBusinesses(transformedBusinesses);

        // Update favorites based on the isFavorite property from API
        const newFavorites = new Set();
        transformedBusinesses.forEach(business => {
          if (business.isFavorite) {
            newFavorites.add(business.id);
          }
        });
        setFavorites(newFavorites);
      } else {
        console.error('Invalid featured businesses response:', response);
        // Use fallback businesses if API fails
        setBusinesses(featuredBusinesses);
      }
    } catch (error) {
      console.error('Error fetching featured businesses:', error);
      // Use fallback businesses if API fails
      setBusinesses(featuredBusinesses);
    } finally {
      setIsLoadingFeatured(false);
    }
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(contentAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Fetch categories and featured businesses when component mounts
    fetchCategories();
    fetchFeaturedBusinesses();
  }, []);

  // Refresh data when screen comes into focus
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Refresh the listing when user comes to this screen
      fetchFeaturedBusinesses();
    });

    return unsubscribe;
  }, [navigation]);

  const handleAddToFavorites = async businessId => {
    console.log('businessIdbusinessId', businessId);

    try {
      const isCurrentlyFavorited = favorites.has(businessId);
      console.log(
        `${isCurrentlyFavorited ? 'Removing from' : 'Adding to'} favorites:`,
        businessId,
      );

      let response;
      if (isCurrentlyFavorited) {
        // Remove from favorites using PUT
        response = await Request.put(`favorites/remove/${businessId}`);
      } else {
        // Add to favorites using PUT
        response = await Request.put(`favorites/add/${businessId}`);
      }

      console.log('Favorite response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to update favorites. Please try again.',
        );
        return;
      }

      if (response && response.success) {
        // Update local favorites state
        setFavorites(prev => {
          const newFavorites = new Set(prev);
          if (isCurrentlyFavorited) {
            newFavorites.delete(businessId);
            Alert.alert('Success', 'Removed from favorites!');
          } else {
            newFavorites.add(businessId);
            Alert.alert('Success', 'Added to favorites!');
          }
          return newFavorites;
        });

        // Update the business data to reflect the favorite status
        setBusinesses(prevBusinesses =>
          prevBusinesses.map(business =>
            business.id === businessId
              ? {...business, isFavorite: !isCurrentlyFavorited}
              : business,
          ),
        );
      } else {
        Alert.alert('Error', 'Failed to update favorites. Please try again.');
      }
    } catch (error) {
      console.error('Error updating favorites:', error);
      Alert.alert('Error', 'Failed to update favorites. Please try again.');
    }
  };

  const handleSearch = text => {
    setSearchQuery(text);
    if (text.trim() === '') {
      // Reset to current featured businesses (from API or fallback)
      fetchFeaturedBusinesses();
    } else {
      // Filter current businesses based on search query
      const currentBusinesses = businesses;
      const filtered = currentBusinesses.filter(
        business =>
          business.name.toLowerCase().includes(text.toLowerCase()) ||
          business.category.toLowerCase().includes(text.toLowerCase()) ||
          business.description.toLowerCase().includes(text.toLowerCase()),
      );
      setBusinesses(filtered);
    }
  };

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
      <Animated.View
        style={[styles.header, {transform: [{translateY: headerAnim}]}]}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.headerGradient}>
          <View style={styles.headerContent}>
            <View style={styles.headerTop}>
              <Text style={styles.appName}>PunjabiPages</Text>
              <View style={styles.headerIcons}>
                <TouchableOpacity style={styles.headerIcon}>
                  <Icon name="wb-sunny" size={24} color="#FFFFFF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerIcon}>
                  <Icon name="search" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.locationContainer}>
              <Icon name="location-on" size={16} color="#FFFFFF" />
              <Text style={styles.locationText}>Tap to set your address</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Search Section */}
        <View style={[styles.section, {}]}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Find Businesses
          </Text>
          <View
            style={[
              styles.searchContainer,
              {backgroundColor: theme.colors.surfaceSecondary},
            ]}>
            <Icon name="search" size={20} color={theme.colors.textSecondary} />
            <TextInput
              style={[styles.searchInput, {color: theme.colors.text}]}
              placeholder="Search restaurants, services, shops..."
              placeholderTextColor={theme.colors.textSecondary}
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>
        </View>

        <Animated.View style={{opacity: contentAnim}}>
          {/* Quick Categories */}
          <View
            style={[
              styles.section,
              {backgroundColor: theme.colors.background},
            ]}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
                Browse Categories
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Categories')}>
                <Text
                  style={[styles.seeAllText, {color: theme.colors.primary}]}>
                  See All
                </Text>
              </TouchableOpacity>
            </View>

            {isLoadingCategories ? (
              <View style={styles.loadingContainer}>
                <Text style={[styles.loadingText, {color: theme.colors.text}]}>
                  Loading categories...
                </Text>
              </View>
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.categoriesGrid}>
                  {categories.slice(0, 8).map((category, index) => (
                    <CategoryItem
                      key={category.category || category.id}
                      category={category}
                      index={index}
                      navigation={navigation}
                    />
                  ))}
                </View>
              </ScrollView>
            )}
          </View>

          {/* Featured Businesses */}
          <View
            style={[
              styles.section,
              {backgroundColor: theme.colors.background},
            ]}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
                Featured Businesses
              </Text>
              {/* <TouchableOpacity
                onPress={() => navigation.navigate('BusinessListing')}>
                <Text style={[styles.seeAll, {color: theme.colors.primary}]}>
                  See All
                </Text>
              </TouchableOpacity> */}
            </View>

            {isLoadingFeatured ? (
              <View style={styles.loadingContainer}>
                <Text style={[styles.loadingText, {color: theme.colors.text}]}>
                  Loading featured businesses...
                </Text>
              </View>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.businessesContainer}>
                {businesses.map((business, index) => (
                  <BusinessCard
                    key={business.id}
                    business={business}
                    index={index}
                    navigation={navigation}
                    isFavorited={favorites.has(business.id)}
                    onToggleFavorite={handleAddToFavorites}
                  />
                ))}
              </ScrollView>
            )}
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    marginLeft: 8,
    fontSize: 14,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  categoriesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
    width: 80,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  businessesContainer: {
    marginBottom: 40,
  },
  businessCard: {
    // width: '20%',
    height: '100%',
    width: 220,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 16,
    borderColor: 'gray',
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    marginLeft: 10,
  },
  businessImage: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  businessBadges: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessInfo: {
    padding: 12,
    // flex: 1,
  },
  businessName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    numberOfLines: 2,
  },
  businessCategory: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 3,
  },
  businessDescription: {
    fontSize: 11,
    color: '#666666',
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  reviews: {
    fontSize: 12,
    color: '#666666',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 6,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },
  allCategoriesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerGradient: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default EnhancedHomeScreen;
