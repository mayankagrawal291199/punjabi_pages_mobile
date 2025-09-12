import React, {useState, useEffect, useRef} from 'react';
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
  FlatList,
  Modal,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {SIZES} from '../constants/theme';
import Request from '../api/Request';
import {
  businessListings,
  getBusinessesByCategory,
  searchBusinesses,
} from '../constants/businessData';

const {width} = Dimensions.get('window');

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
      business.logoUrl || 'https://via.placeholder.com/400x300?text=No+Image',
    ),
    features: Array.isArray(business.services) ? business.services : [],
    isPremium: Boolean(business.status), // Using status as premium indicator
    isVerified: Boolean(business.status), // Using status as verified indicator
    isFavorite: Boolean(business.isFavorite), // New isFavorite property from API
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
    hours: business.hours || {},
    socialLinks: business.socialLinks || {},
    gallery: Array.isArray(business.gallery) ? business.gallery : [],
    introVideo: String(business.introVideo || ''),
    keywords: Array.isArray(business.keywords) ? business.keywords : [],
    // Additional fields from the new API structure
    abn: business.abn || null,
    alternateContacts: business.alternateContacts || {},
    location: business.location || {},
    status: business.status || false,
    isFeature: business.isFeature || false,
    createdAt: business.createdAt || '',
    owner: business.owner || {},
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

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => onToggleFavorite(business._id)}>
          <Icon
            name={isFavorited ? 'favorite' : 'favorite-border'}
            size={20}
            color={theme.colors.error}
          />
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
              {safeBusiness.subcategory}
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
                {safeBusiness.address}, {safeBusiness.city}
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

const CategoryDetailScreen = ({route, navigation}) => {
  const {theme} = useTheme();
  const {category} = route.params || {};

  // Safety check for category parameter
  if (!category) {
    return (
      <SafeAreaView
        style={[styles.container, {backgroundColor: theme.colors.background}]}>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, {color: theme.colors.text}]}>
            Category not found
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text
              style={[styles.backButtonText, {color: theme.colors.primary}]}>
              Go Back
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const [allBusinesses, setAllBusinesses] = useState([]); // Original businesses from API
  const [businesses, setBusinesses] = useState([]); // Filtered businesses for display
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSort, setSelectedSort] = useState('rating');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showSortModal, setShowSortModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null); // Track selected subcategory
  const [favorites, setFavorites] = useState(new Set()); // State to manage favorite businesses

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const headerAnim = useRef(new Animated.Value(0)).current;

  const sortOptions = [
    {id: 'rating', name: 'Rating (High to Low)', icon: 'star'},
    {id: 'name', name: 'Name (A-Z)', icon: 'sort-by-alpha'},
    {id: 'newest', name: 'Newest First', icon: 'schedule'},
    {id: 'distance', name: 'Distance', icon: 'location-on'},
  ];

  const [filterOptions, setFilterOptions] = useState([
    {id: 'all', name: 'All', count: 0},
    {id: 'featured', name: 'Featured', count: 0},
    {id: 'verified', name: 'Verified', count: 0},
    {id: 'premium', name: 'Premium', count: 0},
  ]);

  // Helper function to extract category name
  const getCategoryName = () => {
    return typeof category === 'string'
      ? category
      : category?.name || category?.category || '';
  };

  // Function to fetch businesses from API
  const fetchBusinessesFromAPI = async (categoryName, page = 1) => {
    try {
      setIsLoading(true);
      setApiError(null);

      const params = {
        page: page,
        category: categoryName,
      };

      console.log(
        'Fetching businesses for category:',
        categoryName,
        'with params:',
        params,
      );
      console.log('paramsparams', params);

      const response = await Request.get('businesses/search', params);

      console.log('API Response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load businesses. Please try again.',
        );
        return;
      }

      if (response && response.data && response.data.businesses) {
        const apiBusinesses = response.data.businesses;
        console.log('Fetched businesses:', apiBusinesses.length);
        console.log('First business sample:', apiBusinesses[0]);

        // Update filter counts based on API data
        const updatedFilterOptions = [
          {id: 'all', name: 'All', count: apiBusinesses.length},
          {
            id: 'featured',
            name: 'Featured',
            count: apiBusinesses.filter(b => b.isFeature).length,
          },
          {
            id: 'verified',
            name: 'Verified',
            count: apiBusinesses.filter(b => b.status).length,
          },
          {
            id: 'premium',
            name: 'Premium',
            count: apiBusinesses.filter(b => b.status).length,
          },
        ];

        setFilterOptions(updatedFilterOptions);
        setAllBusinesses(apiBusinesses); // Store original businesses
        setBusinesses(apiBusinesses); // Set filtered businesses initially

        // Update favorites based on the isFavorite property from API
        const newFavorites = new Set();
        apiBusinesses.forEach(business => {
          if (business.isFavorite) {
            newFavorites.add(business._id);
          }
        });
        setFavorites(newFavorites);

        return apiBusinesses;
      } else {
        console.error('Invalid API response:', response);
        setApiError('Failed to load businesses. Please try again.');
        return [];
      }
    } catch (error) {
      console.error('Error fetching businesses from API:', error);
      setApiError('Network error. Please check your connection and try again.');
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Load businesses from API when component mounts
    const categoryName = getCategoryName();
    if (categoryName) {
      fetchBusinessesFromAPI(categoryName);
    }

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Refresh data when screen comes into focus (e.g., when returning from BusinessDetailScreen)
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Refresh the listing when user comes to this screen
      const categoryName = getCategoryName();
      if (categoryName) {
        console.log('Refreshing category data for:', categoryName);
        // Only refresh if not already loading
        if (!isLoading) {
          fetchBusinessesFromAPI(categoryName);
        }
      }
    });

    return unsubscribe;
  }, [navigation, isLoading]);

  useEffect(() => {
    filterAndSortBusinesses();
  }, [
    searchQuery,
    selectedSort,
    selectedFilter,
    selectedSubcategory,
    allBusinesses,
  ]);

  const loadCategoryBusinesses = async () => {
    const categoryName = getCategoryName();
    if (categoryName) {
      await fetchBusinessesFromAPI(categoryName);
    } else {
      // Fallback to local data if no category name
      const categoryBusinesses = getBusinessesByCategory(category?.name || '');
      setBusinesses(categoryBusinesses);
    }
  };

  const filterAndSortBusinesses = () => {
    let filtered = [...allBusinesses]; // Start with all businesses

    // Apply subcategory filter first
    if (selectedSubcategory) {
      filtered = filtered.filter(
        business => business.subCategory === selectedSubcategory,
      );
    }

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        business =>
          business.businessName
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          business.description
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          business.category
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          business.subCategory
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()),
      );
    }

    // Apply status filter
    switch (selectedFilter) {
      case 'featured':
        filtered = filtered.filter(business => business.status);
        break;
      case 'verified':
        filtered = filtered.filter(business => business.status);
        break;
      case 'premium':
        filtered = filtered.filter(business => business.status);
        break;
    }

    // Apply sorting
    switch (selectedSort) {
      case 'name':
        filtered.sort((a, b) =>
          (a.businessName || '').localeCompare(b.businessName || ''),
        );
        break;
      case 'rating':
        // Since API doesn't provide ratings, sort by name as fallback
        filtered.sort((a, b) =>
          (a.businessName || '').localeCompare(b.businessName || ''),
        );
        break;
      case 'newest':
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime(),
        );
        break;
      case 'distance':
        // Mock distance sorting - in real app would use user location
        filtered.sort((a, b) =>
          (a.businessName || '').localeCompare(b.businessName || ''),
        );
        break;
    }

    setBusinesses(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    const categoryName = getCategoryName();
    if (categoryName) {
      await fetchBusinessesFromAPI(categoryName);
    } else {
      await new Promise(resolve => setTimeout(resolve, 1000));
      loadCategoryBusinesses();
    }
    setRefreshing(false);
  };

  const handleBusinessPress = business => {
    navigation.navigate('BusinessDetail', {business});
  };

  const getSubcategories = () => {
    const subcategories = [
      ...new Set(allBusinesses.map(b => b.subCategory).filter(Boolean)),
    ];
    return subcategories.map(sub => ({
      name: sub,
      count: allBusinesses.filter(b => b.subCategory === sub).length,
    }));
  };

  // Function to handle subcategory filtering
  const handleSubcategoryFilter = subcategoryName => {
    console.log('Subcategory filter clicked:', subcategoryName);
    console.log('Current selectedSubcategory:', selectedSubcategory);

    const newSelectedSubcategory =
      selectedSubcategory === subcategoryName ? null : subcategoryName;
    console.log('Setting selectedSubcategory to:', newSelectedSubcategory);

    setSelectedSubcategory(newSelectedSubcategory);

    // Apply filtering immediately with the new value
    let filtered = [...allBusinesses];

    if (newSelectedSubcategory) {
      console.log('Filtering by subcategory:', newSelectedSubcategory);
      filtered = filtered.filter(
        business => business.subCategory === newSelectedSubcategory,
      );
      console.log('Filtered businesses count:', filtered.length);
    } else {
      console.log('Showing all businesses');
    }

    // Apply other filters
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        business =>
          business.businessName
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          business.description
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          business.category
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          business.subCategory
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()),
      );
    }

    // Apply status filter
    switch (selectedFilter) {
      case 'featured':
        filtered = filtered.filter(business => business.status);
        break;
      case 'verified':
        filtered = filtered.filter(business => business.status);
        break;
      case 'premium':
        filtered = filtered.filter(business => business.status);
        break;
    }

    // Apply sorting
    switch (selectedSort) {
      case 'name':
        filtered.sort((a, b) =>
          (a.businessName || '').localeCompare(b.businessName || ''),
        );
        break;
      case 'rating':
        filtered.sort((a, b) =>
          (a.businessName || '').localeCompare(b.businessName || ''),
        );
        break;
      case 'newest':
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime(),
        );
        break;
      case 'distance':
        filtered.sort((a, b) =>
          (a.businessName || '').localeCompare(b.businessName || ''),
        );
        break;
    }

    setBusinesses(filtered);
  };

  // Function to handle adding/removing favorites
  const handleAddToFavorites = async businessId => {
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

      if (response && (response.success || response.message)) {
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
            business._id === businessId
              ? {...business, isFavorite: !isCurrentlyFavorited}
              : business,
          ),
        );

        // Also update allBusinesses to maintain consistency
        setAllBusinesses(prevAllBusinesses =>
          prevAllBusinesses.map(business =>
            business._id === businessId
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

  const renderHeader = () => (
    <Animated.View
      style={[
        styles.header,
        {
          opacity: headerAnim,
          transform: [{translateY: slideAnim}],
        },
      ]}>
      <LinearGradient
        colors={[
          category?.color || '#1867B2',
          `${category?.color || '#1867B2'}CC`,
        ]}
        style={styles.headerGradient}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <View style={styles.categoryIcon}>
            <Icon
              name={category?.icon || 'category'}
              size={32}
              color="#FFFFFF"
            />
          </View>
          <Text style={styles.categoryTitle}>
            {getCategoryName() || 'Category'}
          </Text>
          <Text style={styles.categorySubtitle}>
            {businesses.length} businesses found
          </Text>
          {category?.description && (
            <Text style={styles.categoryDescription}>
              {category.description}
            </Text>
          )}
        </View>
      </LinearGradient>
    </Animated.View>
  );

  const renderSearchAndFilters = () => (
    <Animated.View
      style={[
        styles.searchSection,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      {/* Search Bar */}
      <View
        style={[
          styles.searchContainer,
          {backgroundColor: theme.colors.background},
        ]}>
        <Icon name="search" size={20} color={theme.colors.textSecondary} />
        <TextInput
          style={[styles.searchInput, {color: theme.colors.text}]}
          placeholder={`Search in ${getCategoryName() || 'Category'}...`}
          placeholderTextColor={theme.colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name="clear" size={20} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Buttons */}
      {/* <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}>
        {filterOptions.map(filter => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterButton,
              {
                backgroundColor:
                  selectedFilter === filter.id
                    ? '#1867B2'
                    : theme.colors.background,
              },
            ]}
            onPress={() => setSelectedFilter(filter.id)}>
            <Text
              style={[
                styles.filterButtonText,
                {
                  color:
                    selectedFilter === filter.id
                      ? theme.colors.textInverse
                      : theme.colors.text,
                },
              ]}>
              {filter.name} ({filter.count})
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[
            styles.sortButton,
            {backgroundColor: theme.colors.background},
          ]}
          onPress={() => setShowSortModal(true)}>
          <Icon name="sort" size={16} color={theme.colors.text} />
          <Text style={[styles.sortButtonText, {color: theme.colors.text}]}>
            Sort
          </Text>
        </TouchableOpacity>
      </ScrollView> */}
    </Animated.View>
  );

  const renderSubcategories = () => {
    const subcategories = getSubcategories();
    if (subcategories.length <= 1) return null;

    return (
      <Animated.View
        style={[
          styles.subcategoriesSection,
          {backgroundColor: theme.colors.surface, opacity: fadeAnim},
        ]}>
        <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
          Subcategories
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.subcategoriesContainer}>
            {/* "All" option */}
            <TouchableOpacity
              style={[
                styles.subcategoryCard,
                {
                  backgroundColor:
                    selectedSubcategory === null
                      ? theme.colors.primary
                      : theme.colors.background,
                },
              ]}
              onPress={() => handleSubcategoryFilter(null)}>
              <Text
                style={[
                  styles.subcategoryName,
                  {
                    color:
                      selectedSubcategory === null
                        ? '#FFFFFF'
                        : theme.colors.text,
                  },
                ]}>
                All
              </Text>
              <Text
                style={[
                  styles.subcategoryCount,
                  {
                    color:
                      selectedSubcategory === null
                        ? 'rgba(255, 255, 255, 0.8)'
                        : theme.colors.textSecondary,
                  },
                ]}>
                {allBusinesses.length} businesses
              </Text>
            </TouchableOpacity>

            {subcategories.map((sub, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.subcategoryCard,
                  {
                    backgroundColor:
                      selectedSubcategory === sub.name
                        ? theme.colors.primary
                        : theme.colors.background,
                  },
                ]}
                onPress={() => handleSubcategoryFilter(sub.name)}>
                <Text
                  style={[
                    styles.subcategoryName,
                    {
                      color:
                        selectedSubcategory === sub.name
                          ? '#FFFFFF'
                          : theme.colors.text,
                    },
                  ]}>
                  {sub.name}
                </Text>
                <Text
                  style={[
                    styles.subcategoryCount,
                    {
                      color:
                        selectedSubcategory === sub.name
                          ? 'rgba(255, 255, 255, 0.8)'
                          : theme.colors.textSecondary,
                    },
                  ]}>
                  {sub.count} businesses
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </Animated.View>
    );
  };

  const renderBusinessCard = ({item, index}) => (
    <BusinessCard
      business={item}
      index={index}
      navigation={navigation}
      isFavorited={favorites.has(item._id)}
      onToggleFavorite={handleAddToFavorites}
    />
  );

  const renderSortModal = () => (
    <Modal
      visible={showSortModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowSortModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Sort By
            </Text>
            <TouchableOpacity onPress={() => setShowSortModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.sortOptions}>
            {sortOptions.map(option => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.sortOption,
                  {
                    backgroundColor:
                      selectedSort === option.id
                        ? theme.colors.text
                        : 'transparent',
                  },
                ]}
                onPress={() => {
                  setSelectedSort(option.id);
                  setShowSortModal(false);
                }}>
                <Icon
                  name={option.icon}
                  size={20}
                  color={
                    selectedSort === option.id
                      ? theme.colors.primary
                      : theme.colors.primary
                  }
                />
                <Text
                  style={[
                    styles.sortOptionText,
                    {
                      color:
                        selectedSort === option.id
                          ? theme.colors.primary
                          : theme.colors.text,
                    },
                  ]}>
                  {option.name}
                </Text>
                {selectedSort === option.id && (
                  <Icon name="check" size={20} color={theme.colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar barStyle="light-content" backgroundColor={category.color} />

      {renderHeader()}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderSearchAndFilters()}
        {renderSubcategories()}

        <Animated.View
          style={[
            styles.businessesSection,
            {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
          ]}>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <Icon
                name="hourglass-empty"
                size={48}
                color={theme.colors.textSecondary}
              />
              <Text style={[styles.loadingText, {color: theme.colors.text}]}>
                Loading businesses...
              </Text>
            </View>
          ) : apiError ? (
            <View style={styles.errorContainer}>
              <Icon name="error-outline" size={48} color={theme.colors.error} />
              <Text style={[styles.errorText, {color: theme.colors.text}]}>
                {apiError}
              </Text>
              <TouchableOpacity
                style={[
                  styles.retryButton,
                  {backgroundColor: theme.colors.primary},
                ]}
                onPress={() => {
                  const categoryName = getCategoryName();
                  if (categoryName) {
                    fetchBusinessesFromAPI(categoryName);
                  }
                }}>
                <Text style={[styles.retryButtonText, {color: '#FFFFFF'}]}>
                  Retry
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList
              data={businesses}
              renderItem={renderBusinessCard}
              keyExtractor={item => item._id}
              numColumns={2}
              columnWrapperStyle={styles.row}
              scrollEnabled={false}
              contentContainerStyle={styles.listContent}
              refreshing={refreshing}
              onRefresh={onRefresh}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Icon
                    name="search-off"
                    size={64}
                    color={theme.colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.emptyText,
                      {color: theme.colors.textSecondary},
                    ]}>
                    No businesses found
                  </Text>
                  <Text
                    style={[
                      styles.emptySubtext,
                      {color: theme.colors.textSecondary},
                    ]}>
                    Try adjusting your search or filters
                  </Text>
                </View>
              }
            />
          )}
        </Animated.View>
      </ScrollView>

      {renderSortModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 220,
    // marginBottom: -20,
  },
  headerGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingTop: 10,
  },
  categoryIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 3,
  },
  categorySubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 12,
    fontWeight: '500',
  },
  categoryDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    // marginTop: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginBottom: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  searchInput: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
  },
  filterButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
    marginRight: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sortButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  subcategoriesSection: {
    paddingVertical: 25,
    marginBottom: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  subcategoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  subcategoryCard: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 14,
    marginRight: 14,
    minWidth: 130,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  subcategoryName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  subcategoryCount: {
    fontSize: 12,
  },
  businessesSection: {
    // paddingHorizontal: 10,
    marginVertical: 20,
  },
  listContent: {
    // paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  businessCard: {
    width: '45%',
    borderRadius: 16,
    marginBottom: 20,
    // marginHorizontal: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // minHeight: 320, // Increased height for better spacing
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 110,
  },
  businessImage: {
    width: '100%',
    height: 110,
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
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
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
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
    marginTop: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  reviews: {
    fontSize: 10,
    marginLeft: 4,
    flex: 1,
  },
  price: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 4,
    marginBottom: 2,
  },
  tagText: {
    fontSize: 9,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: '50%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sortOptions: {
    paddingTop: 20,
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 5,
  },
  sortOptionText: {
    fontSize: 16,
    marginLeft: 15,
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  // backButton: {
  //   padding: 16,
  //   borderRadius: 20,
  //   backgroundColor: 'rgba(255, 255, 255, 0.2)',
  // },
  backButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 0,
    marginBottom: 0,
    justifyContent: 'flex-start',
  },
  featureTag: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    marginRight: 4,
    marginBottom: 4,
    maxWidth: '48%', // Slightly wider for better text display
  },
  featureText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  moreFeatures: {
    fontSize: 9,
    marginTop: 2,
  },
});

export default CategoryDetailScreen;
