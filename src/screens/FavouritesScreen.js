import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import Request from '../api/Request';
import SecureStorage, {STORAGE_KEYS} from '../utils/storage';
import {useIsFocused} from '@react-navigation/native';

const mockFavorites = [
  {
    id: '1',
    name: 'Golden Temple Restaurant',
    category: 'Punjabi Cuisine',
    location: 'Southall, London',
    rating: 5,
    isVerified: true,
  },
  {
    id: '2',
    name: 'Singh Brothers Textiles',
    category: 'Traditional Clothing',
    location: 'Birmingham, UK',
    rating: 5,
    isVerified: true,
  },
  {
    id: '3',
    name: 'Gurdwara Community Center',
    category: 'Religious Services',
    location: 'Manchester, UK',
    rating: 5,
    isVerified: false,
  },
];

const FavoriteItem = ({business, index, onRemove, navigation}) => {
  const {theme} = useTheme();
  const slideAnim = useRef(new Animated.Value(100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0,
        delay: index * 150,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleRemove = () => {
    Alert.alert(
      'Remove Favorite',
      `Remove ${business.name} from your favorites?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Remove', style: 'destructive', onPress: onRemove},
      ],
    );
  };

  const handleBusinessPress = () => {
    console.log('Navigating to BusinessDetail with business:', {
      id: business.id,
      name: business.name,
      isFavorite: business.isFavorite,
      category: business.category,
    });
    navigation.navigate('BusinessDetail', {business});
  };

  return (
    <Animated.View
      style={[
        styles.favoriteItem,
        {
          backgroundColor: theme.colors.surface,
          transform: [{translateX: slideAnim}],
          opacity: fadeAnim,
        },
      ]}>
      <TouchableOpacity activeOpacity={0.9} onPress={handleBusinessPress}>
        <View style={styles.businessInfo}>
          <View style={styles.businessHeader}>
            <Text style={[styles.businessName, {color: theme.colors.text}]}>
              {business.name}
            </Text>
            <TouchableOpacity
              onPress={handleRemove}
              style={styles.removeButton}>
              <Icon name="favorite" size={24} color={theme.colors.error} />
            </TouchableOpacity>
          </View>

          <Text
            style={[styles.businessCategory, {color: theme.colors.primary}]}>
            {business.category}{' '}
            {business.subcategory ? `• ${business.subcategory}` : ''}
          </Text>

          <View style={styles.locationContainer}>
            <Icon
              name="location-on"
              size={16}
              color={theme.colors.textSecondary}
            />
            <Text
              style={[
                styles.locationText,
                {color: theme.colors.textSecondary},
              ]}>
              {business.location}
            </Text>
          </View>

          <View style={styles.businessFooter}>
            {business.isVerified && (
              <View
                style={[
                  styles.verifiedBadge,
                  {backgroundColor: `${theme.colors.secondary}20`},
                ]}>
                <Icon
                  name="verified"
                  size={14}
                  color={theme.colors.secondary}
                />
                <Text
                  style={[
                    styles.verifiedText,
                    {color: theme.colors.secondary},
                  ]}>
                  Verified
                </Text>
              </View>
            )}

            {business.isFeature && (
              <View
                style={[
                  styles.featuredBadge,
                  {backgroundColor: `${theme.colors.warning}20`},
                ]}>
                <Icon name="star" size={14} color={theme.colors.warning} />
                <Text
                  style={[styles.featuredText, {color: theme.colors.warning}]}>
                  Featured
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const EmptyState = () => {
  const {theme} = useTheme();
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const translateY = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  return (
    <View style={styles.emptyState}>
      <Animated.View style={{transform: [{translateY}]}}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.emptyIcon}>
          <Icon
            name="favorite-border"
            size={48}
            color={theme.colors.textInverse}
          />
        </LinearGradient>
      </Animated.View>

      <Text style={[styles.emptyTitle, {color: theme.colors.text}]}>
        No Favorites Yet
      </Text>
      <Text style={[styles.emptySubtitle, {color: theme.colors.textSecondary}]}>
        Start exploring and add businesses to your favorites to see them here
      </Text>

      <TouchableOpacity>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.exploreButton}>
          <Text
            style={[
              styles.exploreButtonText,
              {color: theme.colors.textInverse},
            ]}>
            Explore Businesses
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const FavouritesScreen = ({navigation}) => {
  const {theme, isDarkMode} = useTheme();
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const headerAnim = useRef(new Animated.Value(0)).current;

  // Function to fetch favorites from API
  const fetchFavorites = async () => {
    try {
      setIsLoading(true);
      setError(null);

      console.log('Fetching favorites from API...');

      // Call API to get user's favorites using the new endpoint
      const response = await Request.get('favorites/');
      console.log('Favorites API response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load favorites. Please try again.',
        );
        return;
      }

      if (response && response.success) {
        const favoritesData = response.data || [];
        console.log('Favorites data:', favoritesData[0]);

        // Transform API data to match our component structure based on the new response format
        const transformedFavorites = favoritesData.map(favorite => {
          const transformed = {
            id: favorite._id || favorite.id,
            name: favorite.businessName || 'Unknown Business',
            category: favorite.category || 'Unknown Category',
            subcategory: favorite.subCategory || '',
            location: formatLocation(favorite.address), // Use formatted address for display
            rating: 0, // API doesn't provide rating yet
            isVerified: favorite.status || false,
            isFavorite: true, // All items from favorites API are favorites
            description: favorite.description || '',
            image: favorite.logoUrl || favorite.gallery?.[0] || '',
            // Additional fields from the new API structure
            phone: favorite.phone || '',
            email: favorite.email || '',
            website: favorite.website || '',
            contactPerson: favorite.contactPerson || '',
            establishedYear: favorite.establishedYear || null,
            serviceAreas: Array.isArray(favorite.serviceAreas)
              ? favorite.serviceAreas
              : [],
            paymentMethods: Array.isArray(favorite.paymentMethods)
              ? favorite.paymentMethods
              : [],
            certifications: Array.isArray(favorite.certifications)
              ? favorite.certifications
              : [],
            promotions: favorite.promotions || '',
            hours: favorite.hours || {},
            socialLinks: favorite.socialLinks || {},
            gallery: Array.isArray(favorite.gallery) ? favorite.gallery : [],
            introVideo: favorite.introVideo || '',
            keywords: Array.isArray(favorite.keywords) ? favorite.keywords : [],
            status: favorite.status || false,
            isFeature: favorite.isFeature || false,
            popular: favorite.popular || false,
            createdAt: favorite.createdAt || '',
            owner: favorite.owner || {},
            alternateContacts: favorite.alternateContacts || {},
            locationCoordinates: favorite.location || {}, // Keep raw location object separate
            abn: favorite.abn || null,
          };

          console.log(
            `Transformed business ${transformed.name} with isFavorite:`,
            transformed.isFavorite,
          );
          return transformed;
        });

        console.log(
          'transformedFavorites with isFavorite:',
          transformedFavorites.map(fav => ({
            id: fav.id,
            name: fav.name,
            isFavorite: fav.isFavorite,
          })),
        );

        setFavorites(transformedFavorites);
      } else {
        console.error('Failed to fetch favorites:', response);
        setError('Failed to load favorites');
        setFavorites([]);
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
      setError('Failed to load favorites. Please try again.');
      setFavorites([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to format location from address object
  const formatLocation = address => {
    if (!address) return 'Location not available';

    const parts = [
      address.street,
      address.suburb || address.city,
      address.state,
      address.postcode,
    ].filter(Boolean);

    return parts.join(', ') || 'Location not available';
  };

  // Function to remove favorite
  const handleRemoveFavorite = async businessId => {
    try {
      console.log('Removing favorite:', businessId);

      // Call API to remove favorite
      const response = await Request.put(`favorites/remove/${businessId}`);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to remove favorite. Please try again.',
        );
        return;
      }

      if (response && (response.success || response.message)) {
        // Remove from local state
        setFavorites(prev => prev.filter(fav => fav.id !== businessId));
        Alert.alert('Success', 'Removed from favorites!');
      } else {
        console.error('Failed to remove favorite:', response);
        Alert.alert(
          'Error',
          'Failed to remove from favorites. Please try again.',
        );
      }
    } catch (error) {
      console.error('Error removing favorite:', error);
      Alert.alert(
        'Error',
        'Failed to remove from favorites. Please try again.',
      );
    }
  };
  let isfocused = useIsFocused();
  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
    if (isfocused) {
      fetchFavorites();
    }
    // Fetch favorites when component mounts
  }, [isfocused]);

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      {/* Header */}
      <Animated.View style={{opacity: headerAnim}}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.header}>
          <View style={styles.headerContent}>
            <Text
              style={[styles.headerTitle, {color: theme.colors.textInverse}]}>
              My Favorites
            </Text>
            <Text
              style={[
                styles.headerSubtitle,
                {color: theme.colors.textInverse},
              ]}>
              {favorites.length} saved businesses
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Content */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <Icon
            name="hourglass-empty"
            size={48}
            color={theme.colors.textSecondary}
          />
          <Text style={[styles.loadingText, {color: theme.colors.text}]}>
            Loading favorites...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Icon name="error-outline" size={48} color={theme.colors.error} />
          <Text style={[styles.errorText, {color: theme.colors.text}]}>
            {error}
          </Text>
          <TouchableOpacity
            style={[
              styles.retryButton,
              {backgroundColor: theme.colors.primary},
            ]}
            onPress={fetchFavorites}>
            <Text style={[styles.retryButtonText, {color: '#FFFFFF'}]}>
              Retry
            </Text>
          </TouchableOpacity>
        </View>
      ) : favorites.length === 0 ? (
        <EmptyState />
      ) : (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.favoritesContainer}>
            {favorites.map((business, index) => (
              <FavoriteItem
                key={business.id}
                business={business}
                index={index}
                onRemove={() => handleRemoveFavorite(business.id)}
                navigation={navigation}
              />
            ))}
          </View>
          <View style={styles.bottomPadding} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  favoritesContainer: {
    paddingBottom: 20,
  },
  favoriteItem: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  businessInfo: {
    flex: 1,
  },
  businessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },
  removeButton: {
    padding: 4,
  },
  businessCategory: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationText: {
    marginLeft: 6,
    fontSize: 14,
  },
  businessFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  featuredText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  exploreButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 100,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loadingText: {
    fontSize: 18,
    marginTop: 10,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  errorText: {
    fontSize: 18,
    marginTop: 10,
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FavouritesScreen;
