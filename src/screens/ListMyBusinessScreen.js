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
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import Request from '../api/Request';
import SecureStorage, {STORAGE_KEYS} from '../utils/storage';

const {width} = Dimensions.get('window');

const BusinessCard = ({business, index, navigation}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // Add comprehensive data validation to prevent rendering objects as React children
  if (!business || typeof business !== 'object' || !business._id) {
    console.warn('Invalid business data passed to BusinessCard:', business);
    return null;
  }

  // Map API business data to the expected format based on the new structure
  const safeBusiness = {
    id: String(business._id || ''),
    name: String(business.businessName || 'Unknown Business'),
    subcategory: String(business.subCategory || business.category || 'Unknown'),
    address: String(business.address?.street || 'Address not provided'),
    city: String(
      business.address?.city ||
        business.address?.state ||
        'Location not provided',
    ),
    price: '$',
    image: String(
      business.logoUrl ||
        business.gallery?.[0] ||
        'https://via.placeholder.com/400x300?text=No+Image',
    ),
    features: Array.isArray(business.services) ? business.services : [],
    isPremium: Boolean(business.status), // Using status as premium indicator
    isVerified: Boolean(business.status), // Using status as verified indicator
    isFeature: Boolean(business.isFeature), // Featured business indicator
    // Additional API fields
    description: String(business.description || ''),
    phone: String(business.phone || ''),
    email: String(business.email || ''),
    website: String(business.website || ''),
    category: String(business.category || ''),
    establishedYear: business.establishedYear || null,
    contactPerson: String(business.contactPerson || ''),
    serviceAreas: Array.isArray(business.serviceAreas)
      ? business.serviceAreas
      : [],
    paymentMethods: Array.isArray(business.paymentMethods)
      ? business.paymentMethods
      : [],
    certifications: Array.isArray(business.certifications)
      ? business.certifications
      : [],
    promotions: String(business.promotions || ''),
    hours: business.hours || {
      monday: {open: '', close: ''},
      tuesday: {open: '', close: ''},
      wednesday: {open: '', close: ''},
      thursday: {open: '', close: ''},
      friday: {open: '', close: ''},
      saturday: {open: '', close: ''},
      sunday: {open: '', close: ''},
    },
    socialLinks: business.socialLinks || {},
    gallery: Array.isArray(business.gallery) ? business.gallery : [],
    introVideo: String(business.introVideo || ''),
    keywords: Array.isArray(business.keywords) ? business.keywords : [],
    // Additional fields from the new API structure
    abn: business.abn || null,
    alternateContacts: business.alternateContacts || {},
    location: business.location || {},
    createdAt: String(business.createdAt || ''),
    owner: business.owner || {},
    popular: Boolean(business.popular),
    // Fields expected by EditListing screen
    postalCode: String(business.address?.postcode || ''),
    services: Array.isArray(business.services) ? business.services : [],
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

  const handleEditPress = () => {
    navigation.navigate('AddListing', {listing: safeBusiness});
  };

  const formatLocation = address => {
    if (!address) return 'Location not available';
    const parts = [
      address.street,
      address.suburb || address.city,
      address.state,
      address.postcode,
    ].filter(Boolean);
    return parts.join(', ');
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
          {safeBusiness.isFeature && (
            <View
              style={[styles.badge, {backgroundColor: theme.colors.primary}]}>
              <Icon name="star" size={12} color="#FFFFFF" />
              <Text style={styles.badgeText}>Featured</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.editButton} onPress={handleEditPress}>
          <Icon name="edit" size={16} color={theme.colors.textInverse} />
        </TouchableOpacity>

        <View style={styles.businessInfo}>
          <View>
            <Text
              style={[styles.businessName, {color: theme.colors.text}]}
              numberOfLines={1}>
              {safeBusiness.name}
            </Text>
            <Text
              style={[
                styles.businessCategory,
                {color: theme.colors.textSecondary},
              ]}
              numberOfLines={1}>
              {safeBusiness.category} • {safeBusiness.subcategory}
            </Text>
            <View style={styles.businessLocation}>
              <Icon
                name="location-on"
                size={12}
                color={theme.colors.textSecondary}
              />
              <Text
                style={[
                  styles.locationText,
                  {color: theme.colors.textSecondary},
                ]}
                numberOfLines={2}>
                {formatLocation(business.address)}
              </Text>
            </View>
          </View>

          {/* Features */}
          {safeBusiness.features.length > 0 && (
            <View style={styles.featuresContainer}>
              {safeBusiness.features.slice(0, 2).map((feature, index) => (
                <View
                  key={index}
                  style={[
                    styles.featureTag,
                    {backgroundColor: theme.colors.primary},
                  ]}>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
              {safeBusiness.features.length > 2 && (
                <Text
                  style={[
                    styles.moreFeatures,
                    {color: theme.colors.textSecondary},
                  ]}>
                  +{safeBusiness.features.length - 2} more
                </Text>
              )}
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const ListMyBusinessScreen = () => {
  const {theme, isDarkMode} = useTheme();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const isFocused = useIsFocused();

  const [businesses, setBusinesses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMyBusinesses = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await Request.get('businesses/my/businesses');
      console.log('My Businesses API response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load businesses. Please try again.',
        );
        return;
      }

      if (response && response.data && Array.isArray(response.data)) {
        const transformedBusinesses = response.data.map(business => ({
          ...business,
          // Ensure all required fields are present
          _id: business._id || '',
          businessName: business.businessName || 'Unknown Business',
          category: business.category || 'Unknown',
          subCategory: business.subCategory || '',
          description: business.description || '',
          address: business.address || {},
          logoUrl: business.logoUrl || '',
          gallery: Array.isArray(business.gallery) ? business.gallery : [],
          services: Array.isArray(business.services) ? business.services : [],
          status: business.status || false,
          isFeature: business.isFeature || false,
          popular: business.popular || false,
          // Additional fields from API response
          abn: business.abn || null,
          alternateContacts: business.alternateContacts || {},
          location: business.location || {},
          createdAt: business.createdAt || '',
          owner: business.owner || {},
          hours: business.hours || {},
          socialLinks: business.socialLinks || {},
          introVideo: business.introVideo || '',
          keywords: Array.isArray(business.keywords) ? business.keywords : [],
          paymentMethods: Array.isArray(business.paymentMethods)
            ? business.paymentMethods
            : [],
          certifications: Array.isArray(business.certifications)
            ? business.certifications
            : [],
          promotions: business.promotions || '',
          serviceAreas: Array.isArray(business.serviceAreas)
            ? business.serviceAreas
            : [],
          establishedYear: business.establishedYear || null,
          contactPerson: business.contactPerson || '',
          phone: business.phone || '',
          email: business.email || '',
          website: business.website || '',
        }));

        console.log('Transformed businesses:', transformedBusinesses);
        setBusinesses(transformedBusinesses);
      } else {
        setError('No businesses found');
      }
    } catch (error) {
      console.error('Error fetching my businesses:', error);
      setError('Failed to load businesses. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (isFocused) {
      fetchMyBusinesses();
    }
  }, [isFocused]);

  const handleAddNewBusiness = () => {
    navigation.navigate('AddListing');
  };

  const renderBusinessCard = ({item, index}) => (
    <BusinessCard business={item} index={index} navigation={navigation} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon name="business" size={64} color={theme.colors.textSecondary} />
      <Text style={[styles.emptyStateTitle, {color: theme.colors.text}]}>
        No Businesses Found
      </Text>
      <Text
        style={[styles.emptyStateText, {color: theme.colors.textSecondary}]}>
        You haven't listed any businesses yet. Start by adding your first
        business!
      </Text>
      <TouchableOpacity
        style={[styles.addButton, {backgroundColor: theme.colors.primary}]}
        onPress={handleAddNewBusiness}>
        <Icon name="add" size={20} color={theme.colors.textInverse} />
        <Text style={[styles.addButtonText, {color: theme.colors.textInverse}]}>
          Add New Business
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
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
          My Businesses
        </Text>
        <TouchableOpacity
          onPress={handleAddNewBusiness}
          style={styles.addButtonHeader}>
          <Icon name="add" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
      </LinearGradient>

      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Icon
              name="hourglass-empty"
              size={48}
              color={theme.colors.primary}
            />
            <Text style={[styles.loadingText, {color: theme.colors.text}]}>
              Loading your businesses...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Icon name="error" size={48} color={theme.colors.error} />
            <Text style={[styles.errorText, {color: theme.colors.text}]}>
              {error}
            </Text>
            <TouchableOpacity
              style={[
                styles.retryButton,
                {backgroundColor: theme.colors.primary},
              ]}
              onPress={fetchMyBusinesses}>
              <Text
                style={[
                  styles.retryButtonText,
                  {color: theme.colors.textInverse},
                ]}>
                Retry
              </Text>
            </TouchableOpacity>
          </View>
        ) : businesses.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={businesses}
            renderItem={renderBusinessCard}
            keyExtractor={item => item._id}
            numColumns={2}
            columnWrapperStyle={styles.businessRow}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.businessList}
          />
        )}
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 25,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
  },
  addButtonHeader: {
    marginLeft: 15,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    marginTop: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  businessList: {
    paddingBottom: 20,
  },
  businessRow: {
    justifyContent: 'space-between',
  },
  businessCard: {
    width: '48%',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  businessImage: {
    width: '100%',
    height: 110,
    resizeMode: 'cover',
  },
  businessBadges: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 3,
  },
  editButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  businessInfo: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  businessName: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 6,
    lineHeight: 16,
  },
  businessCategory: {
    fontSize: 11,
    marginBottom: 8,
    opacity: 0.8,
  },
  businessLocation: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    flex: 1,
  },
  locationText: {
    fontSize: 10,
    marginLeft: 4,
    flex: 1,
    lineHeight: 14,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  featureTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 4,
    marginBottom: 4,
  },
  featureText: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  moreFeatures: {
    fontSize: 8,
    fontStyle: 'italic',
  },
});

export default ListMyBusinessScreen;
