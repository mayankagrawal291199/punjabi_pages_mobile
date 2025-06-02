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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {SIZES} from '../constants/theme';
import {businessListings, searchBusinesses} from '../constants/businessData';

const {width} = Dimensions.get('window');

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
    category: String(business.category || 'Unknown'),
    address: String(business.address || 'Unknown'),
    city: String(business.city || 'Unknown'),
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
    isPremium: Boolean(business.isPremium),
    isVerified: Boolean(business.isVerified),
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
    navigation.navigate('BusinessDetail', {business});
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
              {safeBusiness.address}, {safeBusiness.city}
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

const AllListingsScreen = ({navigation}) => {
  const {theme} = useTheme();
  const [businesses, setBusinesses] = useState(businessListings);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('name');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const categories = [
    {id: 'all', name: 'All', count: businessListings.length},
    {
      id: 'Food',
      name: 'Food',
      count: businessListings.filter(b => b.category === 'Food').length,
    },
    {
      id: 'Beauty',
      name: 'Beauty',
      count: businessListings.filter(b => b.category === 'Beauty').length,
    },
    {
      id: 'Clothing',
      name: 'Clothing',
      count: businessListings.filter(b => b.category === 'Clothing').length,
    },
    {
      id: 'Health',
      name: 'Health',
      count: businessListings.filter(b => b.category === 'Health').length,
    },
    {
      id: 'Legal',
      name: 'Legal',
      count: businessListings.filter(b => b.category === 'Legal').length,
    },
    {
      id: 'Fitness',
      name: 'Fitness',
      count: businessListings.filter(b => b.category === 'Fitness').length,
    },
    {
      id: 'Community',
      name: 'Community',
      count: businessListings.filter(b => b.category === 'Community').length,
    },
  ];

  const sortOptions = [
    {id: 'name', name: 'Name (A-Z)', icon: 'sort-by-alpha'},
    {id: 'rating', name: 'Rating (High to Low)', icon: 'star'},
    {id: 'newest', name: 'Newest First', icon: 'schedule'},
    {id: 'featured', name: 'Featured First', icon: 'featured-play-list'},
  ];

  useEffect(() => {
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
    ]).start();
  }, []);

  useEffect(() => {
    filterAndSortBusinesses();
  }, [searchQuery, selectedCategory, selectedSort]);

  const filterAndSortBusinesses = () => {
    let filtered = [...businessListings];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = searchBusinesses(searchQuery);
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(
        business => business.category === selectedCategory,
      );
    }

    // Apply sorting
    switch (selectedSort) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Assuming newer businesses have higher IDs
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'featured':
        filtered.sort((a, b) => (b.isPremium ? 1 : 0) - (a.isPremium ? 1 : 0));
        break;
    }

    setBusinesses(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const renderBusinessCard = ({item, index}) => (
    <BusinessCard business={item} index={index} navigation={navigation} />
  );

  const renderCategoryFilter = () => (
    <View style={styles.categoryContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  selectedCategory === category.id
                    ? theme.colors.primary
                    : theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}
            onPress={() => setSelectedCategory(category.id)}>
            <Text
              style={[
                styles.categoryText,
                {
                  color:
                    selectedCategory === category.id
                      ? theme.colors.textInverse
                      : theme.colors.text,
                },
              ]}>
              {category.name}
            </Text>
            <Text
              style={[
                styles.categoryCount,
                {
                  color:
                    selectedCategory === category.id
                      ? theme.colors.textInverse
                      : theme.colors.textSecondary,
                },
              ]}>
              {category.count}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderFilterModal = () => (
    <Modal
      visible={showFilterModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilterModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Sort & Filter
            </Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.sortSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Sort By
            </Text>
            {sortOptions.map(option => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.sortOption,
                  {
                    backgroundColor:
                      selectedSort === option.id
                        ? theme.colors.primaryLight
                        : 'transparent',
                  },
                ]}
                onPress={() => setSelectedSort(option.id)}>
                <Icon
                  name={option.icon}
                  size={20}
                  color={
                    selectedSort === option.id
                      ? theme.colors.primary
                      : theme.colors.textSecondary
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

          <TouchableOpacity
            style={[
              styles.applyButton,
              {backgroundColor: theme.colors.primary},
            ]}
            onPress={() => setShowFilterModal(false)}>
            <Text
              style={[
                styles.applyButtonText,
                {color: theme.colors.textInverse},
              ]}>
              Apply Filters
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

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
          All Listings
        </Text>
        <TouchableOpacity
          onPress={() => setShowFilterModal(true)}
          style={styles.filterButton}>
          <Icon name="tune" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
      </LinearGradient>

      <Animated.View
        style={[
          styles.content,
          {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
        ]}>
        {/* Search Bar */}
        <View
          style={[
            styles.searchContainer,
            {backgroundColor: theme.colors.surface},
          ]}>
          <Icon name="search" size={20} color={theme.colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, {color: theme.colors.text}]}
            placeholder="Search businesses..."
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

        {/* Category Filter */}
        {renderCategoryFilter()}

        {/* Results Count */}
        <View style={styles.resultsContainer}>
          <Text
            style={[styles.resultsText, {color: theme.colors.textSecondary}]}>
            {businesses.length} businesses found
          </Text>
        </View>

        {/* Business List */}
        <FlatList
          data={businesses}
          renderItem={renderBusinessCard}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
            />
          }
          contentContainerStyle={styles.listContainer}
        />
      </Animated.View>

      {renderFilterModal()}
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
  filterButton: {
    marginLeft: SIZES.padding,
  },
  content: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base,
    borderRadius: SIZES.radius,
    marginVertical: SIZES.base,
  },
  searchInput: {
    flex: 1,
    marginLeft: SIZES.base,
    fontSize: SIZES.body3,
  },
  categoryContainer: {
    marginVertical: SIZES.base,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base,
    borderRadius: SIZES.radius,
    marginRight: SIZES.base,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: SIZES.body4,
    fontWeight: '500',
    marginRight: SIZES.base / 2,
  },
  categoryCount: {
    fontSize: SIZES.caption,
  },
  resultsContainer: {
    marginVertical: SIZES.base,
  },
  resultsText: {
    fontSize: SIZES.body4,
  },
  listContainer: {
    paddingBottom: SIZES.padding * 2,
  },
  businessCard: {
    borderRadius: SIZES.radius,
    marginBottom: SIZES.padding,
    overflow: 'hidden',
  },
  businessImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  businessBadges: {
    position: 'absolute',
    top: SIZES.base,
    left: SIZES.base,
    flexDirection: 'row',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.base / 2,
    borderRadius: SIZES.radius / 2,
    marginRight: SIZES.base / 2,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: SIZES.caption,
    fontWeight: 'bold',
    marginLeft: SIZES.base / 2,
  },
  favoriteButton: {
    position: 'absolute',
    top: SIZES.base,
    right: SIZES.base,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: SIZES.base,
  },
  businessInfo: {
    padding: SIZES.padding,
  },
  businessName: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    marginBottom: SIZES.base / 2,
  },
  businessCategory: {
    fontSize: SIZES.body4,
    marginBottom: SIZES.base,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  locationText: {
    fontSize: SIZES.body4,
    marginLeft: SIZES.base / 2,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  rating: {
    fontSize: SIZES.body4,
    fontWeight: '600',
    marginLeft: SIZES.base / 2,
  },
  reviews: {
    fontSize: SIZES.body4,
    marginLeft: SIZES.base / 2,
    flex: 1,
  },
  price: {
    fontSize: SIZES.body3,
    fontWeight: 'bold',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.base / 2,
    borderRadius: SIZES.radius / 2,
    marginRight: SIZES.base / 2,
    marginBottom: SIZES.base / 2,
  },
  tagText: {
    fontSize: SIZES.caption,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: SIZES.radius * 2,
    borderTopRightRadius: SIZES.radius * 2,
    padding: SIZES.padding,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  modalTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
  },
  sortSection: {
    marginBottom: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '600',
    marginBottom: SIZES.padding,
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.padding,
    paddingHorizontal: SIZES.base,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.base / 2,
  },
  sortOptionText: {
    fontSize: SIZES.body3,
    marginLeft: SIZES.padding,
    flex: 1,
  },
  applyButton: {
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginTop: SIZES.padding,
  },
  applyButtonText: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
  },
});

export default AllListingsScreen;
