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
  FlatList,
  Modal,
  Alert,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {SIZES} from '../constants/theme';
import {businessListings} from '../constants/businessData';

const {width} = Dimensions.get('window');

const MyListingsScreen = ({navigation}) => {
  const {theme} = useTheme();

  // Filter businesses to show only user's listings (in real app, filter by user ID)
  const [myListings, setMyListings] = useState(
    businessListings.slice(0, 5), // Simulating user's listings
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const filterOptions = [
    {id: 'all', name: 'All Listings', icon: 'list'},
    {id: 'active', name: 'Active', icon: 'check-circle'},
    {id: 'pending', name: 'Pending', icon: 'schedule'},
    {id: 'suspended', name: 'Suspended', icon: 'pause-circle-filled'},
    {id: 'featured', name: 'Featured', icon: 'star'},
  ];

  const actionOptions = [
    {
      id: 'edit',
      name: 'Edit Listing',
      icon: 'edit',
      color: theme.colors.primary,
    },
    {
      id: 'promote',
      name: 'Promote',
      icon: 'trending-up',
      color: theme.colors.warning,
    },
    {
      id: 'analytics',
      name: 'View Analytics',
      icon: 'analytics',
      color: theme.colors.info,
    },
    {
      id: 'duplicate',
      name: 'Duplicate',
      icon: 'content-copy',
      color: theme.colors.accent,
    },
    {
      id: 'pause',
      name: 'Pause Listing',
      icon: 'pause',
      color: theme.colors.textSecondary,
    },
    {id: 'delete', name: 'Delete', icon: 'delete', color: theme.colors.error},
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

  const getListingStats = () => {
    return {
      total: myListings.length,
      active: myListings.filter(l => l.status === 'active').length,
      pending: myListings.filter(l => l.status === 'pending').length,
      suspended: myListings.filter(l => l.status === 'suspended').length,
      featured: myListings.filter(l => l.isFeatured).length,
      views: myListings.reduce((sum, l) => sum + l.reviewCount * 10, 0), // Simulated views
      inquiries: myListings.reduce(
        (sum, l) => sum + Math.floor(l.reviewCount / 2),
        0,
      ), // Simulated inquiries
    };
  };

  const stats = getListingStats();

  const getFilteredListings = () => {
    let filtered = [...myListings];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        listing =>
          listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          listing.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          listing.address.toLowerCase().includes(searchQuery.toLowerCase()),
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

  const handleActionPress = (action, listing) => {
    setShowActionModal(false);

    switch (action) {
      case 'edit':
        navigation.navigate('EditListing', {listing});
        break;
      case 'promote':
        navigation.navigate('PromoteListing', {listing});
        break;
      case 'analytics':
        navigation.navigate('ListingAnalytics', {listing});
        break;
      case 'duplicate':
        Alert.alert('Duplicate Listing', 'Create a copy of this listing?', [
          {text: 'Cancel', style: 'cancel'},
          {
            text: 'Duplicate',
            onPress: () => console.log('Duplicating listing'),
          },
        ]);
        break;
      case 'pause':
        Alert.alert(
          'Pause Listing',
          'This will temporarily hide your listing from search results.',
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Pause', onPress: () => console.log('Pausing listing')},
          ],
        );
        break;
      case 'delete':
        Alert.alert(
          'Delete Listing',
          'Are you sure you want to delete this listing? This action cannot be undone.',
          [
            {text: 'Cancel', style: 'cancel'},
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () => console.log('Deleting listing'),
            },
          ],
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
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.statsTitle, {color: theme.colors.text}]}>
        Listing Overview
      </Text>

      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <LinearGradient
            colors={theme.colors.gradientPrimary}
            style={styles.statIcon}>
            <Icon name="list" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.total}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Total Listings
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.success, theme.colors.successLight]}
            style={styles.statIcon}>
            <Icon
              name="check-circle"
              size={24}
              color={theme.colors.textInverse}
            />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.active}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Active
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.warning, theme.colors.warningLight]}
            style={styles.statIcon}>
            <Icon name="schedule" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.pending}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Pending
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.accent, theme.colors.accentLight]}
            style={styles.statIcon}>
            <Icon name="star" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.featured}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Featured
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.info, theme.colors.infoLight]}
            style={styles.statIcon}>
            <Icon
              name="visibility"
              size={24}
              color={theme.colors.textInverse}
            />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.views}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Total Views
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={theme.colors.gradientSecondary}
            style={styles.statIcon}>
            <Icon
              name="contact-mail"
              size={24}
              color={theme.colors.textInverse}
            />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.inquiries}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Inquiries
          </Text>
        </View>
      </View>
    </Animated.View>
  );

  const renderListingCard = ({item, index}) => {
    const fadeInAnim = useRef(new Animated.Value(0)).current;
    const slideInAnim = useRef(new Animated.Value(50)).current;

    useEffect(() => {
      const delay = index * 100;
      Animated.parallel([
        Animated.timing(fadeInAnim, {
          toValue: 1,
          duration: 600,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(slideInAnim, {
          toValue: 0,
          duration: 500,
          delay,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    const getStatusColor = status => {
      switch (status) {
        case 'active':
          return theme.colors.success;
        case 'pending':
          return theme.colors.warning;
        case 'suspended':
          return theme.colors.error;
        case 'draft':
          return theme.colors.textSecondary;
        default:
          return theme.colors.textSecondary;
      }
    };

    const getStatusIcon = status => {
      switch (status) {
        case 'active':
          return 'check-circle';
        case 'pending':
          return 'schedule';
        case 'suspended':
          return 'pause-circle-filled';
        case 'draft':
          return 'edit';
        default:
          return 'help';
      }
    };

    return (
      <Animated.View
        style={[
          styles.listingCard,
          {
            backgroundColor: theme.colors.surface,
            opacity: fadeInAnim,
            transform: [{translateY: slideInAnim}],
          },
        ]}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('BusinessDetail', {business: item})
          }
          style={styles.cardContent}>
          <Image source={{uri: item.image}} style={styles.listingImage} />

          <View style={styles.listingInfo}>
            <View style={styles.listingHeader}>
              <Text
                style={[styles.listingName, {color: theme.colors.text}]}
                numberOfLines={1}>
                {item.name}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setSelectedListing(item);
                  setShowActionModal(true);
                }}
                style={styles.moreButton}>
                <Icon
                  name="more-vert"
                  size={20}
                  color={theme.colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            <Text
              style={[
                styles.listingCategory,
                {color: theme.colors.textSecondary},
              ]}>
              {item.category}
            </Text>

            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusBadge,
                  {backgroundColor: getStatusColor(item.status || 'active')},
                ]}>
                <Icon
                  name={getStatusIcon(item.status || 'active')}
                  size={12}
                  color="#FFFFFF"
                />
                <Text style={styles.statusText}>
                  {(item.status || 'active').charAt(0).toUpperCase() +
                    (item.status || 'active').slice(1)}
                </Text>
              </View>

              {item.isFeatured && (
                <View
                  style={[
                    styles.featuredBadge,
                    {backgroundColor: theme.colors.warning},
                  ]}>
                  <Icon name="star" size={12} color="#FFFFFF" />
                  <Text style={styles.featuredText}>Featured</Text>
                </View>
              )}
            </View>

            <View style={styles.listingStats}>
              <View style={styles.statGroup}>
                <Icon name="star" size={16} color={theme.colors.warning} />
                <Text style={[styles.statText, {color: theme.colors.text}]}>
                  {item.rating?.toFixed(1) || '0.0'}
                </Text>
              </View>

              <View style={styles.statGroup}>
                <Icon name="visibility" size={16} color={theme.colors.info} />
                <Text style={[styles.statText, {color: theme.colors.text}]}>
                  {(item.reviewCount || 0) * 10} views
                </Text>
              </View>

              <View style={styles.statGroup}>
                <Icon
                  name="contact-mail"
                  size={16}
                  color={theme.colors.accent}
                />
                <Text style={[styles.statText, {color: theme.colors.text}]}>
                  {Math.floor((item.reviewCount || 0) / 2)} inquiries
                </Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  {backgroundColor: theme.colors.primaryLight},
                ]}
                onPress={() =>
                  navigation.navigate('EditListing', {listing: item})
                }>
                <Icon name="edit" size={16} color={theme.colors.primary} />
                <Text
                  style={[
                    styles.actionButtonText,
                    {color: theme.colors.primary},
                  ]}>
                  Edit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionButton,
                  {backgroundColor: theme.colors.infoLight},
                ]}
                onPress={() =>
                  navigation.navigate('ListingAnalytics', {listing: item})
                }>
                <Icon name="analytics" size={16} color={theme.colors.info} />
                <Text
                  style={[styles.actionButtonText, {color: theme.colors.info}]}>
                  Analytics
                </Text>
              </TouchableOpacity>
            </View>
          </View>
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
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Filter Listings
            </Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.filterOptions}>
            {filterOptions.map(option => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.filterOption,
                  {
                    backgroundColor:
                      selectedFilter === option.id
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
                  color={
                    selectedFilter === option.id
                      ? theme.colors.primary
                      : theme.colors.textSecondary
                  }
                />
                <Text
                  style={[
                    styles.filterOptionText,
                    {
                      color:
                        selectedFilter === option.id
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
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Listing Actions
            </Text>
            <TouchableOpacity onPress={() => setShowActionModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.actionOptions}>
            {actionOptions.map(option => (
              <TouchableOpacity
                key={option.id}
                style={styles.actionOption}
                onPress={() => handleActionPress(option.id, selectedListing)}>
                <Icon name={option.icon} size={20} color={option.color} />
                <Text
                  style={[styles.actionOptionText, {color: theme.colors.text}]}>
                  {option.name}
                </Text>
                <Icon
                  name="chevron-right"
                  size={20}
                  color={theme.colors.textSecondary}
                />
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
          My Listings
        </Text>
        <TouchableOpacity
          onPress={() => setShowFilterModal(true)}
          style={styles.filterButton}>
          <Icon name="filter-list" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
      </LinearGradient>

      <Animated.View
        style={[
          styles.content,
          {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
        ]}>
        {/* Stats Overview */}
        {renderStatsCard()}

        {/* Search Bar */}
        <View
          style={[
            styles.searchContainer,
            {backgroundColor: theme.colors.surface},
          ]}>
          <Icon name="search" size={20} color={theme.colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, {color: theme.colors.text}]}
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

        {/* Listings List */}
        <FlatList
          data={getFilteredListings()}
          renderItem={renderListingCard}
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
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Icon
                name="business"
                size={64}
                color={theme.colors.textSecondary}
              />
              <Text style={[styles.emptyTitle, {color: theme.colors.text}]}>
                No listings found
              </Text>
              <Text
                style={[
                  styles.emptySubtitle,
                  {color: theme.colors.textSecondary},
                ]}>
                Create your first business listing to get started
              </Text>
              <TouchableOpacity
                style={[
                  styles.createButton,
                  {backgroundColor: theme.colors.primary},
                ]}
                onPress={() => navigation.navigate('AddListing')}>
                <Text
                  style={[
                    styles.createButtonText,
                    {color: theme.colors.textInverse},
                  ]}>
                  Create Listing
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </Animated.View>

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
  statsContainer: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginVertical: SIZES.base,
  },
  statsTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    marginBottom: SIZES.padding,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: (width - SIZES.padding * 4) / 3,
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.base,
  },
  statValue: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    marginBottom: SIZES.base / 2,
  },
  statLabel: {
    fontSize: SIZES.caption,
    textAlign: 'center',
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
  listContainer: {
    paddingBottom: SIZES.padding * 2,
  },
  listingCard: {
    borderRadius: SIZES.radius,
    marginBottom: SIZES.padding,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
  },
  listingImage: {
    width: 100,
    height: 120,
    resizeMode: 'cover',
  },
  listingInfo: {
    flex: 1,
    padding: SIZES.padding,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.base / 2,
  },
  listingName: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
    flex: 1,
  },
  moreButton: {
    padding: SIZES.base / 2,
  },
  listingCategory: {
    fontSize: SIZES.body4,
    marginBottom: SIZES.base,
  },
  statusContainer: {
    flexDirection: 'row',
    marginBottom: SIZES.base,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.base / 2,
    borderRadius: SIZES.radius / 2,
    marginRight: SIZES.base / 2,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: SIZES.caption,
    fontWeight: 'bold',
    marginLeft: SIZES.base / 2,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.base,
    paddingVertical: SIZES.base / 2,
    borderRadius: SIZES.radius / 2,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: SIZES.caption,
    fontWeight: 'bold',
    marginLeft: SIZES.base / 2,
  },
  listingStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.base,
  },
  statGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: SIZES.caption,
    marginLeft: SIZES.base / 2,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base / 2,
    borderRadius: SIZES.radius / 2,
    flex: 0.48,
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    marginLeft: SIZES.base / 2,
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
  filterOptions: {
    marginBottom: SIZES.padding,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.padding,
    paddingHorizontal: SIZES.base,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.base / 2,
  },
  filterOptionText: {
    fontSize: SIZES.body3,
    marginLeft: SIZES.padding,
    flex: 1,
  },
  actionOptions: {
    marginBottom: SIZES.padding,
  },
  actionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.padding,
    paddingHorizontal: SIZES.base,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.base / 2,
  },
  actionOptionText: {
    fontSize: SIZES.body3,
    marginLeft: SIZES.padding,
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.padding * 3,
  },
  emptyTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    marginTop: SIZES.padding,
    marginBottom: SIZES.base,
  },
  emptySubtitle: {
    fontSize: SIZES.body3,
    textAlign: 'center',
    marginBottom: SIZES.padding * 2,
  },
  createButton: {
    paddingHorizontal: SIZES.padding * 2,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.radius,
  },
  createButtonText: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
  },
});

export default MyListingsScreen;
