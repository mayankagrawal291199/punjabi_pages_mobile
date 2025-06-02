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
import {
  businessListings,
  getBusinessesByCategory,
  searchBusinesses,
} from '../constants/businessData';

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
    subcategory: String(business.subcategory || 'Unknown'),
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
              styles.businessSubcategory,
              {color: theme.colors.textSecondary},
            ]}>
            {safeBusiness.subcategory}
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

const CategoryDetailScreen = ({route, navigation}) => {
  const {theme} = useTheme();
  const {category} = route.params;

  const [businesses, setBusinesses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSort, setSelectedSort] = useState('rating');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showSortModal, setShowSortModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const headerAnim = useRef(new Animated.Value(0)).current;

  const sortOptions = [
    {id: 'rating', name: 'Rating (High to Low)', icon: 'star'},
    {id: 'name', name: 'Name (A-Z)', icon: 'sort-by-alpha'},
    {id: 'newest', name: 'Newest First', icon: 'schedule'},
    {id: 'distance', name: 'Distance', icon: 'location-on'},
  ];

  const filterOptions = [
    {id: 'all', name: 'All', count: 0},
    {id: 'featured', name: 'Featured', count: 0},
    {id: 'verified', name: 'Verified', count: 0},
    {id: 'premium', name: 'Premium', count: 0},
  ];

  useEffect(() => {
    loadCategoryBusinesses();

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

  useEffect(() => {
    filterAndSortBusinesses();
  }, [searchQuery, selectedSort, selectedFilter]);

  const loadCategoryBusinesses = () => {
    const categoryBusinesses = getBusinessesByCategory(category.name);
    setBusinesses(categoryBusinesses);

    // Update filter counts
    filterOptions[0].count = categoryBusinesses.length;
    filterOptions[1].count = categoryBusinesses.filter(
      b => b.isFeatured,
    ).length;
    filterOptions[2].count = categoryBusinesses.filter(
      b => b.isVerified,
    ).length;
    filterOptions[3].count = categoryBusinesses.filter(b => b.isPremium).length;
  };

  const filterAndSortBusinesses = () => {
    let filtered = getBusinessesByCategory(category.name);

    // Apply search filter
    if (searchQuery.trim()) {
      const searchResults = searchBusinesses(searchQuery);
      filtered = searchResults.filter(
        business => business.category === category.name,
      );
    }

    // Apply status filter
    switch (selectedFilter) {
      case 'featured':
        filtered = filtered.filter(business => business.isFeatured);
        break;
      case 'verified':
        filtered = filtered.filter(business => business.isVerified);
        break;
      case 'premium':
        filtered = filtered.filter(business => business.isPremium);
        break;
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
        filtered.sort(
          (a, b) =>
            new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime(),
        );
        break;
      case 'distance':
        // Mock distance sorting - in real app would use user location
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setBusinesses(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    loadCategoryBusinesses();
    setRefreshing(false);
  };

  const handleBusinessPress = business => {
    navigation.navigate('BusinessDetail', {business});
  };

  const getSubcategories = () => {
    const categoryBusinesses = getBusinessesByCategory(category.name);
    const subcategories = [
      ...new Set(categoryBusinesses.map(b => b.subcategory)),
    ];
    return subcategories.map(sub => ({
      name: sub,
      count: categoryBusinesses.filter(b => b.subcategory === sub).length,
    }));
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
        colors={[category.color, `${category.color}CC`]}
        style={styles.headerGradient}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <View style={styles.categoryIcon}>
            <Icon name={category.icon} size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.categoryTitle}>{category.name}</Text>
          <Text style={styles.categorySubtitle}>
            {businesses.length} businesses found
          </Text>
          {category.description && (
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
          placeholder={`Search in ${category.name}...`}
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
      <ScrollView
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
                    ? theme.colors.primary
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
      </ScrollView>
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
            {subcategories.map((sub, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.subcategoryCard,
                  {backgroundColor: theme.colors.background},
                ]}
                onPress={() => {
                  // Filter by subcategory
                  const filtered = getBusinessesByCategory(
                    category.name,
                  ).filter(b => b.subcategory === sub.name);
                  setBusinesses(filtered);
                }}>
                <Text
                  style={[styles.subcategoryName, {color: theme.colors.text}]}>
                  {sub.name}
                </Text>
                <Text
                  style={[
                    styles.subcategoryCount,
                    {color: theme.colors.textSecondary},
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
    <BusinessCard business={item} index={index} navigation={navigation} />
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
                        ? theme.colors.primaryLight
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
          <FlatList
            data={businesses}
            renderItem={renderBusinessCard}
            keyExtractor={item => item.id}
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
    height: 200,
    marginBottom: -30,
  },
  headerGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  headerContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  categoryIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  categoryTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  categorySubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 10,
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
    marginTop: 30,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  filterButtonText: {
    fontSize: 14,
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
    paddingVertical: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  subcategoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  subcategoryCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginRight: 12,
    minWidth: 120,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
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
    paddingHorizontal: 10,
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  businessCard: {
    width: (width - 40) / 2,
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
    height: 120,
    resizeMode: 'cover',
  },
  businessBadges: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
    marginBottom: 2,
  },
  badgeText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 2,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  businessInfo: {
    padding: 12,
  },
  businessName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  businessSubcategory: {
    fontSize: 12,
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  locationText: {
    fontSize: 10,
    marginLeft: 4,
    flex: 1,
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
});

export default CategoryDetailScreen;
