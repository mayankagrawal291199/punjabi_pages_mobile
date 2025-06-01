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
  TextInput,
  FlatList,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SHADOWS, ANIMATIONS } from '../constants/theme';
import { categories, getFeaturedCategories, Category } from '../constants/categories';
import FloatingActionButton from '../components/FloatingActionButton';

const { width: screenWidth } = Dimensions.get('window');

interface HomeScreenProps {
  navigation: any;
  onProfilePress?: () => void;
  onAddBusinessPress?: () => void;
  onBusinessListingPress?: () => void;
}

interface Business {
  id: string;
  name: string;
  category: string;
  address: string;
  phone: string;
  rating: number;
  reviews: number;
  distance: string;
  verified: boolean;
  featured: boolean;
  image?: string;
}

const mockBusinesses: Business[] = [
  {
    id: '1',
    name: 'Amritsar Kitchen',
    category: 'Restaurant & Food',
    address: '123 Harris Street, Pyrmont, Sydney NSW 2009',
    phone: '+61 2 9896 5432',
    rating: 4.8,
    reviews: 156,
    distance: '2.1 km',
    verified: true,
    featured: true,
  },
  {
    id: '2',
    name: 'Gurdwara Sydney',
    category: 'Religious Centers',
    address: '456 George Street, Sydney NSW 2000',
    phone: '+61 2 9987 6543',
    rating: 4.9,
    reviews: 89,
    distance: '1.5 km',
    verified: true,
    featured: false,
  },
  {
    id: '3',
    name: 'Punjab Spice Mart',
    category: 'Grocery & Shopping',
    address: '789 Crown Street, Surry Hills NSW 2010',
    phone: '+61 2 9876 5432',
    rating: 4.6,
    reviews: 234,
    distance: '3.2 km',
    verified: true,
    featured: true,
  },
  {
    id: '4',
    name: 'Dr. Singh Clinic',
    category: 'Healthcare & Medical',
    address: '321 Oxford Street, Bondi Junction NSW 2022',
    phone: '+61 2 9765 4321',
    rating: 4.7,
    reviews: 78,
    distance: '4.1 km',
    verified: true,
    featured: false,
  },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  navigation,
  onProfilePress = () => navigation.navigate('Account'),
  onAddBusinessPress = () => navigation.navigate('AddListing'),
  onBusinessListingPress = () => navigation.navigate('BusinessListing'),
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filteredBusinesses, setFilteredBusinesses] = useState(mockBusinesses);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const headerSlideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    const entranceAnimation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: ANIMATIONS.slow,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
      Animated.timing(headerSlideAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        delay: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    entranceAnimation.start();
  }, []);

  useEffect(() => {
    let filtered = mockBusinesses;

    if (searchQuery) {
      filtered = filtered.filter(business =>
        business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(business => business.category === selectedCategory);
    }

    setFilteredBusinesses(filtered);
  }, [searchQuery, selectedCategory]);

  const handleCategoryPress = (categoryName: string) => {
    setSelectedCategory(categoryName);
  };

  const handleBusinessPress = (business: Business) => {
    // Convert Business to the format expected by BusinessDetailScreen
    const businessDetail = {
      id: business.id,
      name: business.name,
      description: `${business.category} located in ${business.address.split(',')[0]}`,
      category: business.category,
      image: business.image || 'https://via.placeholder.com/400x300',
      rating: business.rating,
      reviews: business.reviews,
      phone: business.phone,
      email: `info@${business.name.toLowerCase().replace(/\s+/g, '')}.com`,
      website: `https://${business.name.toLowerCase().replace(/\s+/g, '')}.com`,
      address: business.address,
      hours: 'Mon-Fri: 9AM-6PM, Sat-Sun: 10AM-4PM',
      price: business.featured ? '$$' : '$',
      features: business.verified ? ['Verified', 'WiFi', 'Parking'] : ['WiFi'],
      gallery: [
        business.image || 'https://via.placeholder.com/400x300',
        'https://via.placeholder.com/400x300/ff0000',
        'https://via.placeholder.com/400x300/00ff00',
      ],
    };
    
    navigation.navigate('BusinessDetail', { business: businessDetail });
  };

  const handleBusinessCall = (phone: string) => {
    // In a real app, this would open the phone dialer
    console.log(`Calling ${phone}`);
  };

  const handleBusinessDirections = (address: string) => {
    // In a real app, this would open maps with directions
    console.log(`Getting directions to ${address}`);
  };

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.quickActionsTitle}>Quick Actions</Text>
      
      <View style={styles.quickActionsGrid}>
        <TouchableOpacity 
          style={styles.quickActionItem}
          onPress={onBusinessListingPress}
        >
          <LinearGradient
            colors={COLORS.gradientPrimary}
            style={styles.quickActionGradient}
          >
            <Icon name="business-center" size={SIZES.iconLarge} color={COLORS.white} />
          </LinearGradient>
          <Text style={styles.quickActionText}>List Business</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickActionItem}>
          <LinearGradient
            colors={COLORS.gradientSecondary}
            style={styles.quickActionGradient}
          >
            <Icon name="event" size={SIZES.iconLarge} color={COLORS.white} />
          </LinearGradient>
          <Text style={styles.quickActionText}>Events</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickActionItem}>
          <LinearGradient
            colors={[COLORS.success, COLORS.primary]}
            style={styles.quickActionGradient}
          >
            <Icon name="volunteer-activism" size={SIZES.iconLarge} color={COLORS.white} />
          </LinearGradient>
          <Text style={styles.quickActionText}>Community</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickActionItem}>
          <LinearGradient
            colors={[COLORS.warning, COLORS.secondary]}
            style={styles.quickActionGradient}
          >
            <Icon name="support" size={SIZES.iconLarge} color={COLORS.white} />
          </LinearGradient>
          <Text style={styles.quickActionText}>Support</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCategoryCard = ({ item }: { item: Category }) => {
    const isSelected = selectedCategory === item.name;
    
    return (
      <TouchableOpacity
        style={[
          styles.categoryCard,
          isSelected && styles.selectedCategoryCard,
        ]}
        onPress={() => handleCategoryPress(item.name)}
      >
        <View style={[styles.categoryIconContainer, { backgroundColor: `${item.color}20` }]}>
          <Icon 
            name={item.icon} 
            size={SIZES.iconLarge} 
            color={item.color} 
          />
        </View>
        <Text style={[styles.categoryName, isSelected && styles.selectedCategoryName]}>
          {item.name}
        </Text>
        <Text style={styles.categoryDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderBusinessCard = ({ item }: { item: Business }) => (
    <TouchableOpacity 
      style={styles.businessCard}
      onPress={() => handleBusinessPress(item)}
      activeOpacity={0.8}
    >
      {item.featured && (
        <View style={styles.featuredBadge}>
          <Icon name="star" size={SIZES.iconSmall} color={COLORS.white} />
          <Text style={styles.featuredText}>FEATURED</Text>
        </View>
      )}
      
      <View style={styles.businessHeader}>
        <View style={styles.businessIconContainer}>
          <Icon name="business" size={SIZES.iconLarge} color={COLORS.primary} />
        </View>
        
        <View style={styles.businessInfo}>
          <View style={styles.businessNameRow}>
            <Text style={styles.businessName}>{item.name}</Text>
            {item.verified && (
              <Icon name="verified" size={SIZES.iconMedium} color={COLORS.success} />
            )}
          </View>
          
          <Text style={styles.businessCategory}>{item.category}</Text>
          
          <View style={styles.ratingContainer}>
            <Icon name="star" size={SIZES.iconSmall} color={COLORS.warning} />
            <Text style={styles.ratingText}>{item.rating}</Text>
            <Text style={styles.reviewsText}>({item.reviews} reviews)</Text>
          </View>
        </View>
      </View>

      <Text style={styles.businessAddress} numberOfLines={2}>
        📍 {item.address}
      </Text>

      <View style={styles.businessFooter}>
        <View style={styles.distanceContainer}>
          <Icon name="location-on" size={SIZES.iconSmall} color={COLORS.textLight} />
          <Text style={styles.distanceText}>{item.distance}</Text>
        </View>
        
        <View style={styles.businessActions}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: COLORS.primary }]}
            onPress={(e) => {
              e.stopPropagation();
              handleBusinessCall(item.phone);
            }}
          >
            <Icon name="phone" size={SIZES.iconMedium} color={COLORS.white} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: COLORS.secondary }]}
            onPress={(e) => {
              e.stopPropagation();
              handleBusinessDirections(item.address);
            }}
          >
            <Icon name="directions" size={SIZES.iconMedium} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            transform: [{ translateY: headerSlideAnim }],
          },
        ]}
      >
        <LinearGradient
          colors={COLORS.gradientPrimary}
          style={styles.headerGradient}
        >
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <Text style={styles.welcomeText}>Welcome to</Text>
              <Text style={styles.appName}>Punjabi Pages</Text>
            </View>
            
            <TouchableOpacity style={styles.profileButton} onPress={onProfilePress}>
              <Icon name="account-circle" size={SIZES.iconXL} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Icon name="search" size={SIZES.iconMedium} color={COLORS.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search businesses, services..."
              placeholderTextColor={COLORS.gray}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery ? (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Icon name="clear" size={SIZES.iconMedium} color={COLORS.gray} />
              </TouchableOpacity>
            ) : null}
          </View>
        </LinearGradient>
      </Animated.View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Quick Actions */}
        <Animated.View
          style={[
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {renderQuickActions()}
        </Animated.View>

        {/* Categories Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Browse Categories</Text>
            <TouchableOpacity
              onPress={() => handleCategoryPress('all')}
              style={[
                styles.viewAllButton,
                selectedCategory === 'all' && styles.viewAllButtonActive,
              ]}
            >
              <Text style={[
                styles.viewAllText,
                selectedCategory === 'all' && styles.viewAllTextActive,
              ]}>
                All
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={categories}
            renderItem={renderCategoryCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          />
        </Animated.View>

        {/* Featured Businesses */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'all' ? 'Featured Businesses' : `${selectedCategory} Businesses`}
          </Text>
          
          {filteredBusinesses.length > 0 ? (
            <FlatList
              data={filteredBusinesses}
              renderItem={renderBusinessCard}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.businessesContainer}
            />
          ) : (
            <View style={styles.emptyState}>
              <Icon name="search-off" size={SIZES.iconXL} color={COLORS.gray} />
              <Text style={styles.emptyStateText}>No businesses found</Text>
              <Text style={styles.emptyStateSubtext}>
                Try adjusting your search or browse different categories
              </Text>
            </View>
          )}
        </Animated.View>

        {/* Bottom Padding for FAB */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Floating Action Button */}
      <FloatingActionButton onPress={onAddBusinessPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    zIndex: 10,
  },
  headerGradient: {
    paddingTop: SIZES.medium,
    paddingBottom: SIZES.large,
    paddingHorizontal: SIZES.large,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.large,
  },
  headerLeft: {
    flex: 1,
  },
  welcomeText: {
    fontSize: SIZES.body1,
    color: COLORS.white,
    opacity: 0.9,
  },
  appName: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  profileButton: {
    padding: SIZES.base,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLarge,
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.base,
    ...SHADOWS.medium,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.body1,
    color: COLORS.text,
    marginLeft: SIZES.base,
    padding: 0,
  },
  content: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: SIZES.extraLarge * 2,
  },
  quickActionsContainer: {
    marginTop: SIZES.large,
    paddingHorizontal: SIZES.large,
  },
  quickActionsTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.medium,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SIZES.medium,
  },
  quickActionItem: {
    flex: 1,
    alignItems: 'center',
  },
  quickActionGradient: {
    width: SIZES.iconXL + SIZES.large,
    height: SIZES.iconXL + SIZES.large,
    borderRadius: (SIZES.iconXL + SIZES.large) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.base,
    ...SHADOWS.medium,
  },
  quickActionText: {
    fontSize: SIZES.body2,
    color: COLORS.text,
    textAlign: 'center',
    fontWeight: '600',
  },
  section: {
    marginTop: SIZES.extraLarge,
    paddingHorizontal: SIZES.large,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.medium,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  viewAllButton: {
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.base,
    borderRadius: SIZES.radiusMedium,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  viewAllButtonActive: {
    backgroundColor: COLORS.primary,
  },
  viewAllText: {
    fontSize: SIZES.body2,
    color: COLORS.primary,
    fontWeight: '600',
  },
  viewAllTextActive: {
    color: COLORS.white,
  },
  categoriesContainer: {
    paddingRight: SIZES.large,
  },
  categoryCard: {
    width: 150,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.medium,
    marginRight: SIZES.medium,
    alignItems: 'center',
    ...SHADOWS.light,
  },
  selectedCategoryCard: {
    borderWidth: 2,
    borderColor: COLORS.secondary,
    ...SHADOWS.medium,
  },
  categoryIconContainer: {
    width: SIZES.iconXL + SIZES.medium,
    height: SIZES.iconXL + SIZES.medium,
    borderRadius: (SIZES.iconXL + SIZES.medium) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.base,
  },
  categoryName: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SIZES.base / 2,
  },
  selectedCategoryName: {
    color: COLORS.secondary,
  },
  categoryDescription: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 16,
  },
  businessesContainer: {
    gap: SIZES.medium,
  },
  businessCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.large,
    ...SHADOWS.medium,
    position: 'relative',
  },
  featuredBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: COLORS.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.base / 2,
    borderTopRightRadius: SIZES.radiusLarge,
    borderBottomLeftRadius: SIZES.radiusMedium,
    gap: SIZES.base / 2,
  },
  featuredText: {
    fontSize: SIZES.caption,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  businessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.medium,
  },
  businessIconContainer: {
    width: SIZES.iconXL + SIZES.medium,
    height: SIZES.iconXL + SIZES.medium,
    borderRadius: SIZES.radiusMedium,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SIZES.medium,
  },
  businessInfo: {
    flex: 1,
  },
  businessNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.base,
  },
  businessName: {
    fontSize: SIZES.h5,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  businessCategory: {
    fontSize: SIZES.body2,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: SIZES.base / 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.base / 2,
    marginTop: SIZES.base / 2,
  },
  ratingText: {
    fontSize: SIZES.body2,
    fontWeight: '600',
    color: COLORS.text,
  },
  reviewsText: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
  },
  businessAddress: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    lineHeight: 18,
    marginBottom: SIZES.medium,
  },
  businessFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.base / 2,
  },
  distanceText: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
  },
  businessActions: {
    flexDirection: 'row',
    gap: SIZES.base,
  },
  actionButton: {
    width: SIZES.buttonHeight,
    height: SIZES.buttonHeight,
    borderRadius: SIZES.buttonHeight / 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.light,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SIZES.extraLarge * 2,
  },
  emptyStateText: {
    fontSize: SIZES.h5,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SIZES.medium,
  },
  emptyStateSubtext: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: SIZES.base,
    lineHeight: 20,
  },
  bottomPadding: {
    height: SIZES.extraLarge * 2,
  },
});

export default HomeScreen; 