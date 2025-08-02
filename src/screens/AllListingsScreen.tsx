import React, { useState, useEffect, useRef } from 'react';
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
import { useTheme } from '../contexts/ThemeContext';
import { SIZES } from '../constants/theme';
import { businessListings, searchBusinesses, Business } from '../constants/businessData';
import Request from '../api/Request';

const { width } = Dimensions.get('window');

interface AllListingsScreenProps {
  navigation: any;
}

interface APICategory {
  category: string;
  subcategories: string[];
}

interface CategoryFilter {
  id: string;
  name: string;
  count: number;
}

const BusinessCard = ({business, index, navigation}: {business: Business; index: number; navigation: any}) => {
  const { theme } = useTheme();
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
    rating: typeof business.rating === 'number' && !isNaN(business.rating) ? business.rating : 0,
    reviewCount: typeof business.reviewCount === 'number' && !isNaN(business.reviewCount) ? business.reviewCount : 0,
    price: String(business.price || '$'),
    image: String(business.image || 'https://via.placeholder.com/400x300'),
    features: Array.isArray(business.features) ? business.features.filter(f => typeof f === 'string') : [],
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
    navigation.navigate('BusinessDetail', { business });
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
        <Image source={{uri: safeBusiness.image}} style={styles.businessImage} />
        
        <View style={styles.businessBadges}>
          {safeBusiness.isPremium && (
            <View style={[styles.badge, {backgroundColor: theme.colors.warning}]}>
              <Icon name="star" size={12} color="#FFFFFF" />
              <Text style={styles.badgeText}>Premium</Text>
            </View>
          )}
          {safeBusiness.isVerified && (
            <View style={[styles.badge, {backgroundColor: theme.colors.success}]}>
              <Icon name="verified" size={12} color="#FFFFFF" />
              <Text style={styles.badgeText}>Verified</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.favoriteButton}>
          <Icon name="favorite-border" size={20} color={theme.colors.error} />
        </TouchableOpacity>

        <View style={styles.businessInfo}>
          <Text style={[styles.businessName, { color: theme.colors.text }]} numberOfLines={1}>
            {safeBusiness.name}
          </Text>
          <Text style={[styles.businessCategory, { color: theme.colors.textSecondary }]}>
            {safeBusiness.category}
          </Text>
          
          <View style={styles.locationContainer}>
            <Icon name="location-on" size={14} color={theme.colors.textSecondary} />
            <Text style={[styles.locationText, { color: theme.colors.textSecondary }]} numberOfLines={1}>
              {safeBusiness.address}, {safeBusiness.city}
            </Text>
          </View>

          <View style={styles.ratingContainer}>
            <Icon name="star" size={16} color={theme.colors.warning} />
            <Text style={[styles.rating, { color: theme.colors.text }]}>
              {safeBusiness.rating.toFixed(1)}
            </Text>
            <Text style={[styles.reviews, { color: theme.colors.textSecondary }]}>
              ({safeBusiness.reviewCount} reviews)
            </Text>
            <Text style={[styles.price, { color: theme.colors.primary }]}>
              {safeBusiness.price}
            </Text>
          </View>

          <View style={styles.tagsContainer}>
            {safeBusiness.features.slice(0, 2).map((feature, idx) => (
              <View key={idx} style={[styles.tag, {backgroundColor: theme.colors.primaryLight}]}>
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

const AllListingsScreen: React.FC<AllListingsScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const [businesses, setBusinesses] = useState<Business[]>(businessListings);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('name');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [categories, setCategories] = useState<APICategory[]>([]);
  const [categoryFilters, setCategoryFilters] = useState<CategoryFilter[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const sortOptions = [
    { id: 'name', name: 'Name (A-Z)', icon: 'sort-by-alpha' },
    { id: 'rating', name: 'Rating (High to Low)', icon: 'star' },
    { id: 'newest', name: 'Newest First', icon: 'schedule' },
    { id: 'featured', name: 'Featured First', icon: 'featured-play-list' },
  ];

  // Fetch categories from API
  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    try {
      const response = await Request.get('businesses/categories');
      console.log('Categories response:', response);
      
      if (response && response.success && response.data && response.data.categories) {
        const apiCategories = response.data.categories;
        setCategories(apiCategories);
        
        // Create category filters from API categories
        const filters: CategoryFilter[] = [
          { id: 'all', name: 'All', count: businessListings.length }
        ];
        
        apiCategories.forEach(apiCat => {
          const count = businessListings.filter(b => b.category === apiCat.category).length;
          filters.push({
            id: apiCat.category,
            name: apiCat.category,
            count: count
          });
        });
        
        setCategoryFilters(filters);
      } else {
        console.error('Invalid categories response:', response);
        // Use fallback categories if API fails
        const fallbackFilters = [
          { id: 'all', name: 'All', count: businessListings.length },
          { id: 'Food', name: 'Food', count: businessListings.filter(b => b.category === 'Food').length },
          { id: 'Beauty', name: 'Beauty', count: businessListings.filter(b => b.category === 'Beauty').length },
          { id: 'Clothing', name: 'Clothing', count: businessListings.filter(b => b.category === 'Clothing').length },
          { id: 'Health', name: 'Health', count: businessListings.filter(b => b.category === 'Health').length },
          { id: 'Legal', name: 'Legal', count: businessListings.filter(b => b.category === 'Legal').length },
          { id: 'Fitness', name: 'Fitness', count: businessListings.filter(b => b.category === 'Fitness').length },
          { id: 'Community', name: 'Community', count: businessListings.filter(b => b.category === 'Community').length },
        ];
        setCategoryFilters(fallbackFilters);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Use fallback categories if API fails
      const fallbackFilters = [
        { id: 'all', name: 'All', count: businessListings.length },
        { id: 'Food', name: 'Food', count: businessListings.filter(b => b.category === 'Food').length },
        { id: 'Beauty', name: 'Beauty', count: businessListings.filter(b => b.category === 'Beauty').length },
        { id: 'Clothing', name: 'Clothing', count: businessListings.filter(b => b.category === 'Clothing').length },
        { id: 'Health', name: 'Health', count: businessListings.filter(b => b.category === 'Health').length },
        { id: 'Legal', name: 'Legal', count: businessListings.filter(b => b.category === 'Legal').length },
        { id: 'Fitness', name: 'Fitness', count: businessListings.filter(b => b.category === 'Fitness').length },
        { id: 'Community', name: 'Community', count: businessListings.filter(b => b.category === 'Community').length },
      ];
      setCategoryFilters(fallbackFilters);
    } finally {
      setIsLoadingCategories(false);
    }
  };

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
    
    // Fetch categories when component mounts
    fetchCategories();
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
      filtered = filtered.filter(business => business.category === selectedCategory);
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
        filtered.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
        break;
      case 'featured':
        filtered.sort((a, b) => {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return b.rating - a.rating;
        });
        break;
    }

    setBusinesses(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    filterAndSortBusinesses();
    setRefreshing(false);
  };

  const renderBusinessCard = ({ item, index }: { item: Business; index: number }) => (
    <BusinessCard 
      business={item} 
      index={index} 
      navigation={navigation} 
    />
  );

  const renderCategoryFilter = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryFilter}>
      {categoryFilters.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.categoryButton,
            {
              backgroundColor: selectedCategory === category.id
                ? theme.colors.primary
                : theme.colors.surface,
            },
          ]}
          onPress={() => setSelectedCategory(category.id)}>
          <Text
            style={[
              styles.categoryButtonText,
              {
                color: selectedCategory === category.id
                  ? theme.colors.textInverse
                  : theme.colors.text,
              },
            ]}>
            {category.name} ({category.count})
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderFilterModal = () => (
    <Modal
      visible={showFilterModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilterModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Sort By</Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.sortOptions}>
            {sortOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.sortOption,
                  {
                    backgroundColor: selectedSort === option.id
                      ? theme.colors.primaryLight
                      : 'transparent',
                  },
                ]}
                onPress={() => {
                  setSelectedSort(option.id);
                  setShowFilterModal(false);
                }}>
                <Icon 
                  name={option.icon} 
                  size={20} 
                  color={selectedSort === option.id ? theme.colors.primary : theme.colors.textSecondary} 
                />
                <Text
                  style={[
                    styles.sortOptionText,
                    {
                      color: selectedSort === option.id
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
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.background === '#121212' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.primary}
      />

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          { backgroundColor: theme.colors.surface, opacity: fadeAnim },
        ]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          All Listings ({businesses.length})
        </Text>
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => setShowFilterModal(true)}>
          <Icon name="sort" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </Animated.View>

      {/* Search Bar */}
      <Animated.View
        style={[
          styles.searchSection,
          { backgroundColor: theme.colors.surface, opacity: fadeAnim },
        ]}>
        <View style={[styles.searchContainer, { backgroundColor: theme.colors.background }]}>
          <Icon name="search" size={20} color={theme.colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.colors.text }]}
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
      </Animated.View>

      {/* Category Filter */}
      <Animated.View style={{ opacity: fadeAnim }}>
        {renderCategoryFilter()}
      </Animated.View>

      {/* Business List */}
      <Animated.View
        style={[
          styles.listContainer,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}>
        <FlatList
          data={businesses}
          renderItem={renderBusinessCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          refreshing={refreshing}
          onRefresh={onRefresh}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="search-off" size={64} color={theme.colors.textSecondary} />
              <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                No businesses found
              </Text>
              <Text style={[styles.emptySubtext, { color: theme.colors.textSecondary }]}>
                Try adjusting your search or filters
              </Text>
            </View>
          }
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  sortButton: {
    padding: 8,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },
  categoryFilter: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 10,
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
    shadowOffset: { width: 0, height: 2 },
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
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 2,
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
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
  businessCategory: {
    fontSize: 12,
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  locationText: {
    fontSize: 11,
    marginLeft: 4,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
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
    fontWeight: '600',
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

export default AllListingsScreen; 