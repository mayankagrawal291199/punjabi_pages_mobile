import React, { useState, useRef, useEffect } from 'react';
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
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { SIZES } from '../constants/theme';
import { businessListings, Business } from '../constants/businessData';

const { width } = Dimensions.get('window');

interface MyListingsScreenProps {
  navigation: any;
}

interface ListingStats {
  total: number;
  active: number;
  pending: number;
  suspended: number;
  featured: number;
  views: number;
  inquiries: number;
}

const MyListingsScreen: React.FC<MyListingsScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  
  // Filter businesses to show only user's listings (in real app, filter by user ID)
  const [myListings, setMyListings] = useState<Business[]>(
    businessListings.slice(0, 5) // Simulating user's listings
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedListing, setSelectedListing] = useState<Business | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const filterOptions = [
    { id: 'all', name: 'All Listings', icon: 'list' },
    { id: 'active', name: 'Active', icon: 'check-circle' },
    { id: 'pending', name: 'Pending', icon: 'schedule' },
    { id: 'suspended', name: 'Suspended', icon: 'pause-circle-filled' },
    { id: 'featured', name: 'Featured', icon: 'star' },
  ];

  const actionOptions = [
    { id: 'edit', name: 'Edit Listing', icon: 'edit', color: theme.colors.primary },
    { id: 'promote', name: 'Promote', icon: 'trending-up', color: theme.colors.warning },
    { id: 'analytics', name: 'View Analytics', icon: 'analytics', color: theme.colors.info },
    { id: 'duplicate', name: 'Duplicate', icon: 'content-copy', color: theme.colors.accent },
    { id: 'pause', name: 'Pause Listing', icon: 'pause', color: theme.colors.textSecondary },
    { id: 'delete', name: 'Delete', icon: 'delete', color: theme.colors.error },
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

  const getListingStats = (): ListingStats => {
    return {
      total: myListings.length,
      active: myListings.filter(l => l.status === 'active').length,
      pending: myListings.filter(l => l.status === 'pending').length,
      suspended: myListings.filter(l => l.status === 'suspended').length,
      featured: myListings.filter(l => l.isFeatured).length,
      views: myListings.reduce((sum, l) => sum + (l.reviewCount * 10), 0), // Simulated views
      inquiries: myListings.reduce((sum, l) => sum + Math.floor(l.reviewCount / 2), 0), // Simulated inquiries
    };
  };

  const stats = getListingStats();

  const getFilteredListings = () => {
    let filtered = [...myListings];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(listing =>
        listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    switch (selectedFilter) {
      case 'active':
        filtered = filtered.filter(l => l.status === 'active');
        break;
      case 'pending':
        filtered = filtered.filter(l => l.status === 'pending');
        break;
      case 'suspended':
        filtered = filtered.filter(l => l.status === 'suspended');
        break;
      case 'featured':
        filtered = filtered.filter(l => l.isFeatured);
        break;
    }

    return filtered;
  };

  const handleActionPress = (action: string, listing: Business) => {
    setShowActionModal(false);
    
    switch (action) {
      case 'edit':
        navigation.navigate('EditListing', { listing });
        break;
      case 'promote':
        navigation.navigate('PromoteListing', { listing });
        break;
      case 'analytics':
        navigation.navigate('ListingAnalytics', { listing });
        break;
      case 'duplicate':
        Alert.alert(
          'Duplicate Listing',
          'Create a copy of this listing?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Duplicate', onPress: () => console.log('Duplicating listing') },
          ]
        );
        break;
      case 'pause':
        Alert.alert(
          'Pause Listing',
          'This will temporarily hide your listing from search results.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Pause', onPress: () => console.log('Pausing listing') },
          ]
        );
        break;
      case 'delete':
        Alert.alert(
          'Delete Listing',
          'Are you sure you want to delete this listing? This action cannot be undone.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => console.log('Deleting listing') },
          ]
        );
        break;
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const renderStatsCard = () => (
    <Animated.View
      style={[
        styles.statsContainer,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      <Text style={[styles.statsTitle, { color: theme.colors.text }]}>
        Listing Overview
      </Text>
      
      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <LinearGradient
            colors={theme.colors.gradientPrimary}
            style={styles.statIcon}>
            <Icon name="business" size={20} color="#FFFFFF" />
          </LinearGradient>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{stats.total}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Total</Text>
        </View>
        
        <View style={styles.statItem}>
          <LinearGradient
            colors={['#10B981', '#059669']}
            style={styles.statIcon}>
            <Icon name="check-circle" size={20} color="#FFFFFF" />
          </LinearGradient>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{stats.active}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Active</Text>
        </View>
        
        <View style={styles.statItem}>
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            style={styles.statIcon}>
            <Icon name="star" size={20} color="#FFFFFF" />
          </LinearGradient>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{stats.featured}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Featured</Text>
        </View>
        
        <View style={styles.statItem}>
          <LinearGradient
            colors={['#8B5CF6', '#7C3AED']}
            style={styles.statIcon}>
            <Icon name="visibility" size={20} color="#FFFFFF" />
          </LinearGradient>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{stats.views}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Views</Text>
        </View>
      </View>
    </Animated.View>
  );

  const renderListingCard = ({ item, index }: { item: Business; index: number }) => {
    const cardFadeAnim = useRef(new Animated.Value(0)).current;
    const cardSlideAnim = useRef(new Animated.Value(50)).current;

    useEffect(() => {
      const delay = index * 100;
      Animated.parallel([
        Animated.timing(cardFadeAnim, {
          toValue: 1,
          duration: 600,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(cardSlideAnim, {
          toValue: 0,
          duration: 500,
          delay,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    const getStatusColor = (status: string) => {
      switch (status) {
        case 'active': return '#10B981';
        case 'pending': return '#F59E0B';
        case 'suspended': return '#EF4444';
        default: return theme.colors.textSecondary;
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case 'active': return 'check-circle';
        case 'pending': return 'schedule';
        case 'suspended': return 'pause-circle-filled';
        default: return 'help';
      }
    };

    return (
      <Animated.View
        style={[
          styles.listingCard,
          {
            backgroundColor: theme.colors.surface,
            opacity: cardFadeAnim,
            transform: [{ translateY: cardSlideAnim }],
          },
        ]}>
        
        {/* Featured Badge */}
        {item.isFeatured && (
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            style={styles.featuredBadge}>
            <Icon name="star" size={12} color="#FFFFFF" />
            <Text style={styles.featuredText}>FEATURED</Text>
          </LinearGradient>
        )}

        <TouchableOpacity
          style={styles.listingContent}
          onPress={() => navigation.navigate('BusinessDetail', { business: item })}
          activeOpacity={0.8}>
          
          <View style={styles.listingHeader}>
            <Image source={{ uri: item.image }} style={styles.listingImage} />
            
            <View style={styles.listingInfo}>
              <Text style={[styles.listingName, { color: theme.colors.text }]} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={[styles.listingCategory, { color: theme.colors.textSecondary }]}>
                {item.category} • {item.city}
              </Text>
              
              <View style={styles.listingMeta}>
                <View style={styles.ratingContainer}>
                  <Icon name="star" size={14} color="#F59E0B" />
                  <Text style={[styles.rating, { color: theme.colors.text }]}>
                    {item.rating}
                  </Text>
                  <Text style={[styles.reviewCount, { color: theme.colors.textSecondary }]}>
                    ({item.reviewCount})
                  </Text>
                </View>
                
                <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}20` }]}>
                  <Icon name={getStatusIcon(item.status)} size={12} color={getStatusColor(item.status)} />
                  <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                    {item.status.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Quick Stats */}
          <View style={styles.quickStats}>
            <View style={styles.quickStat}>
              <Icon name="visibility" size={16} color={theme.colors.textSecondary} />
              <Text style={[styles.quickStatText, { color: theme.colors.textSecondary }]}>
                {item.reviewCount * 10} views
              </Text>
            </View>
            <View style={styles.quickStat}>
              <Icon name="phone" size={16} color={theme.colors.textSecondary} />
              <Text style={[styles.quickStatText, { color: theme.colors.textSecondary }]}>
                {Math.floor(item.reviewCount / 2)} calls
              </Text>
            </View>
            <View style={styles.quickStat}>
              <Icon name="schedule" size={16} color={theme.colors.textSecondary} />
              <Text style={[styles.quickStatText, { color: theme.colors.textSecondary }]}>
                {item.dateAdded}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Action Button */}
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => {
            setSelectedListing(item);
            setShowActionModal(true);
          }}>
          <Icon name="more-vert" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderFilterModal = () => (
    <Modal
      visible={showFilterModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilterModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Filter Listings</Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.filterOptions}>
            {filterOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.filterOption,
                  {
                    backgroundColor: selectedFilter === option.id
                      ? theme.colors.primaryLight
                      : 'transparent',
                  },
                ]}
                onPress={() => {
                  setSelectedFilter(option.id);
                  setShowFilterModal(false);
                }}>
                <Icon 
                  name={option.icon} 
                  size={20} 
                  color={selectedFilter === option.id ? theme.colors.primary : theme.colors.textSecondary} 
                />
                <Text
                  style={[
                    styles.filterOptionText,
                    {
                      color: selectedFilter === option.id
                        ? theme.colors.primary
                        : theme.colors.text,
                    },
                  ]}>
                  {option.name}
                </Text>
                {selectedFilter === option.id && (
                  <Icon name="check" size={20} color={theme.colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderActionModal = () => (
    <Modal
      visible={showActionModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowActionModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              {selectedListing?.name}
            </Text>
            <TouchableOpacity onPress={() => setShowActionModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.actionOptions}>
            {actionOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.actionOption}
                onPress={() => selectedListing && handleActionPress(option.id, selectedListing)}>
                <Icon name={option.icon} size={20} color={option.color} />
                <Text style={[styles.actionOptionText, { color: theme.colors.text }]}>
                  {option.name}
                </Text>
                <Icon name="chevron-right" size={20} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );

  const filteredListings = getFilteredListings();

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
          My Listings
        </Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.navigate('AddListing')}>
          <Icon name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        
        {/* Stats Overview */}
        {renderStatsCard()}

        {/* Search and Filter */}
        <Animated.View
          style={[
            styles.searchSection,
            { backgroundColor: theme.colors.surface, opacity: fadeAnim },
          ]}>
          <View style={[styles.searchContainer, { backgroundColor: theme.colors.background }]}>
            <Icon name="search" size={20} color={theme.colors.textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: theme.colors.text }]}
              placeholder="Search your listings..."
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
          
          <TouchableOpacity
            style={[styles.filterButton, { backgroundColor: theme.colors.primary }]}
            onPress={() => setShowFilterModal(true)}>
            <Icon name="filter-list" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </Animated.View>

        {/* Listings */}
        <Animated.View
          style={[
            styles.listingsSection,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Your Listings ({filteredListings.length})
            </Text>
            <Text style={[styles.filterIndicator, { color: theme.colors.textSecondary }]}>
              {selectedFilter === 'all' ? 'All' : filterOptions.find(f => f.id === selectedFilter)?.name}
            </Text>
          </View>

          {filteredListings.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="business" size={64} color={theme.colors.textSecondary} />
              <Text style={[styles.emptyStateText, { color: theme.colors.textSecondary }]}>
                {searchQuery ? 'No listings found' : 'No listings yet'}
              </Text>
              <Text style={[styles.emptyStateSubtext, { color: theme.colors.textTertiary }]}>
                {searchQuery 
                  ? 'Try adjusting your search terms' 
                  : 'Create your first business listing to get started'
                }
              </Text>
              {!searchQuery && (
                <TouchableOpacity
                  style={[styles.createButton, { backgroundColor: theme.colors.primary }]}
                  onPress={() => navigation.navigate('AddListing')}>
                  <Icon name="add" size={20} color="#FFFFFF" />
                  <Text style={styles.createButtonText}>Create Listing</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            <FlatList
              data={filteredListings}
              renderItem={renderListingCard}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
              contentContainerStyle={styles.listingsContainer}
            />
          )}
        </Animated.View>
      </ScrollView>

      {renderFilterModal()}
      {renderActionModal()}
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
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  statsContainer: {
    margin: 20,
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 12,
  },
  searchContainer: {
    flex: 1,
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
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listingsSection: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  filterIndicator: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  listingsContainer: {
    paddingBottom: 20,
  },
  listingCard: {
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    position: 'relative',
  },
  featuredBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
    gap: 4,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  listingContent: {
    padding: 16,
  },
  listingHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  listingImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
  },
  listingInfo: {
    flex: 1,
  },
  listingName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  listingCategory: {
    fontSize: 14,
    marginBottom: 8,
  },
  listingMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  quickStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  quickStatText: {
    fontSize: 12,
  },
  actionButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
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
    maxHeight: '80%',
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
    flex: 1,
  },
  filterOptions: {
    paddingTop: 20,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 5,
  },
  filterOptionText: {
    fontSize: 16,
    marginLeft: 15,
    flex: 1,
  },
  actionOptions: {
    paddingTop: 20,
  },
  actionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 5,
  },
  actionOptionText: {
    fontSize: 16,
    marginLeft: 15,
    flex: 1,
  },
});

export default MyListingsScreen; 