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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {businessListings, featuredBusinesses} from '../constants/businessData';

const {width: screenWidth} = Dimensions.get('window');

const categories = [
  {id: '1', name: 'Food', icon: 'restaurant'},
  {id: '2', name: 'Services', icon: 'build'},
  {id: '3', name: 'Clothing', icon: 'checkroom'},
  {id: '4', name: 'Beauty', icon: 'face'},
  {id: '5', name: 'Health', icon: 'local-hospital'},
  {id: '6', name: 'Legal', icon: 'gavel'},
  {id: '7', name: 'Fitness', icon: 'fitness-center'},
  {id: '8', name: 'Community', icon: 'people'},
];

const BusinessCard = ({business, index, navigation}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // Add comprehensive data validation to prevent rendering objects as React children
  if (!business || typeof business !== 'object' || !business.id) {
    console.warn('Invalid business data passed to BusinessCard:', business);
    return null;
  }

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

  return (
    <Animated.View
      style={[
        styles.businessCard,
        {
          backgroundColor: theme.colors.surface,
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        },
      ]}>
      <TouchableOpacity onPress={handleBusinessPress}>
        <Image
          source={{uri: safeBusiness.image}}
          style={styles.businessImage}
        />

        <View style={styles.businessBadges}>
          {safeBusiness.isPremium && (
            <View
              style={[styles.badge, {backgroundColor: theme.colors.warning}]}>
              <Icon name="star" size={12} color="#FFFFFF" />
              <Text style={styles.badgeText}>Premium</Text>
            </View>
          )}
          {safeBusiness.isVerified && (
            <View
              style={[styles.badge, {backgroundColor: theme.colors.success}]}>
              <Icon name="verified" size={12} color="#FFFFFF" />
              <Text style={styles.badgeText}>Verified</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.favoriteButton}>
          <Icon name="favorite-border" size={20} color={theme.colors.error} />
        </TouchableOpacity>

        <View style={styles.businessInfo}>
          <Text
            style={[styles.businessName, {color: theme.colors.text}]}
            numberOfLines={1}>
            {safeBusiness.name}
          </Text>
          <Text
            style={[
              styles.businessCategory,
              {color: theme.colors.textSecondary},
            ]}>
            {safeBusiness.category}
          </Text>

          <View style={styles.locationContainer}>
            <Icon
              name="location-on"
              size={14}
              color={theme.colors.textSecondary}
            />
            <Text
              style={[styles.locationText, {color: theme.colors.textSecondary}]}
              numberOfLines={1}>
              {safeBusiness.city}
            </Text>
          </View>

          <View style={styles.ratingContainer}>
            <Icon name="star" size={16} color={theme.colors.warning} />
            <Text style={[styles.rating, {color: theme.colors.text}]}>
              {safeBusiness.rating.toFixed(1)}
            </Text>
            <Text style={[styles.reviews, {color: theme.colors.textSecondary}]}>
              ({safeBusiness.reviewCount} reviews)
            </Text>
            <Text style={[styles.price, {color: theme.colors.primary}]}>
              {safeBusiness.price}
            </Text>
          </View>

          <View style={styles.tagsContainer}>
            {safeBusiness.features.slice(0, 2).map((feature, idx) => (
              <View
                key={idx}
                style={[
                  styles.tag,
                  {backgroundColor: theme.colors.primaryLight},
                ]}>
                <Text style={[styles.tagText, {color: theme.colors.primary}]}>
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
    const delay = index * 100;
    Animated.spring(scaleAnim, {
      toValue: 1,
      delay,
      tension: 50,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCategoryPress = () => {
    navigation.navigate('CategoryDetail', {
      category: {
        id: category.id,
        name: category.name,
        icon: category.icon,
        color: theme.colors.primary,
        description: `Discover the best ${category.name.toLowerCase()} businesses in your area`,
      },
    });
  };

  return (
    <Animated.View style={{transform: [{scale: scaleAnim}]}}>
      <TouchableOpacity
        style={[styles.categoryItem, {}]}
        onPress={handleCategoryPress}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.categoryIcon}>
          <Icon name={category.icon} size={24} color="#FFFFFF" />
        </LinearGradient>
        <Text style={[styles.categoryText, {color: theme.colors.text}]}>
          {category.name}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const EnhancedHomeScreen = ({navigation}) => {
  const {theme} = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [businesses, setBusinesses] = useState(featuredBusinesses);
  const headerAnim = useRef(new Animated.Value(-100)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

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
  }, []);

  const handleSearch = text => {
    setSearchQuery(text);
    if (text.trim() === '') {
      setBusinesses(featuredBusinesses);
    } else {
      const filtered = businessListings.filter(
        business =>
          business.name.toLowerCase().includes(text.toLowerCase()) ||
          business.category.toLowerCase().includes(text.toLowerCase()) ||
          business.city.toLowerCase().includes(text.toLowerCase()) ||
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
        <View style={[styles.section, {backgroundColor: theme.colors.surface}]}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            Find Businesses
          </Text>
          <View
            style={[
              styles.searchContainer,
              {backgroundColor: theme.colors.background},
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
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Quick Categories
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.categoriesGrid}>
                {categories.map((category, index) => (
                  <CategoryItem
                    key={category.id}
                    category={category}
                    index={index}
                    navigation={navigation}
                  />
                ))}
              </View>
            </ScrollView>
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
              <TouchableOpacity
                onPress={() => navigation.navigate('BusinessListing')}>
                <Text style={[styles.seeAll, {color: theme.colors.primary}]}>
                  See All
                </Text>
              </TouchableOpacity>
            </View>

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
                />
              ))}
            </ScrollView>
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
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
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
  businessesContainer: {},
  businessCard: {
    borderRadius: 16,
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
    height: 200,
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
    padding: 16,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  businessCategory: {
    fontSize: 14,
    color: '#666666',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
});

export default EnhancedHomeScreen;
