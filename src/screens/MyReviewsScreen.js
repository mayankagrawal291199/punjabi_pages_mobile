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

const {width} = Dimensions.get('window');

// Sample reviews data
const sampleReviews = [
  {
    id: 1,
    businessName: 'Punjabi Dhaba Restaurant',
    businessImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    rating: 5,
    comment:
      'Amazing authentic Punjabi food! The butter chicken was incredible and the naan was perfectly soft. Highly recommend this place for anyone craving real Indian flavors.',
    date: '2024-01-15',
    helpful: 12,
    businessResponse:
      'Thank you so much for your wonderful review! We are delighted that you enjoyed our butter chicken and naan. We look forward to serving you again soon!',
    images: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    ],
  },
  {
    id: 2,
    businessName: 'Sikh Temple Community Center',
    businessImage:
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 5,
    comment:
      'Beautiful and peaceful place. The community is very welcoming and the langar (free meal) service is heartwarming. A true example of Sikh values.',
    date: '2024-01-10',
    helpful: 8,
    businessResponse: null,
    images: [],
  },
  {
    id: 3,
    businessName: 'Punjab Grocery Store',
    businessImage:
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 4,
    comment:
      'Great selection of Indian groceries and spices. Prices are reasonable and staff is helpful. Could use better organization in some aisles.',
    date: '2024-01-05',
    helpful: 5,
    businessResponse:
      'Thank you for your feedback! We are working on improving our store layout and organization. Your suggestions are valuable to us.',
    images: [],
  },
  {
    id: 4,
    businessName: 'Bollywood Dance Academy',
    businessImage:
      'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 5,
    comment:
      'Excellent dance classes! The instructors are professional and patient. My daughter loves coming here and has learned so much.',
    date: '2023-12-28',
    helpful: 15,
    businessResponse:
      'We are so happy to hear that your daughter is enjoying her dance classes! Thank you for choosing our academy.',
    images: [
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    ],
  },
  {
    id: 5,
    businessName: 'Turban & More Fashion',
    businessImage:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    rating: 3,
    comment:
      'Good variety of traditional clothing but customer service could be improved. Some items are overpriced compared to other stores.',
    date: '2023-12-20',
    helpful: 3,
    businessResponse: null,
    images: [],
  },
];

const MyReviewsScreen = ({navigation}) => {
  const {theme} = useTheme();
  const [reviews, setReviews] = useState(sampleReviews);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const filterOptions = [
    {id: 'all', name: 'All Reviews', icon: 'rate-review'},
    {id: '5', name: '5 Stars', icon: 'star'},
    {id: '4', name: '4 Stars', icon: 'star'},
    {id: '3', name: '3 Stars', icon: 'star'},
    {id: '2', name: '2 Stars', icon: 'star'},
    {id: '1', name: '1 Star', icon: 'star'},
    {id: 'with-response', name: 'With Business Response', icon: 'reply'},
    {id: 'with-photos', name: 'With Photos', icon: 'photo'},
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

  const getReviewStats = () => {
    const totalReviews = reviews.length;
    const averageRating =
      reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;
    const totalHelpful = reviews.reduce(
      (sum, review) => sum + review.helpful,
      0,
    );
    const withResponse = reviews.filter(
      review => review.businessResponse,
    ).length;
    const withPhotos = reviews.filter(
      review => review.images && review.images.length > 0,
    ).length;

    return {
      total: totalReviews,
      average: averageRating,
      helpful: totalHelpful,
      withResponse,
      withPhotos,
    };
  };

  const stats = getReviewStats();

  const getFilteredReviews = () => {
    let filtered = [...reviews];

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        review =>
          review.businessName
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          review.comment.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Apply rating filter
    switch (selectedFilter) {
      case '5':
      case '4':
      case '3':
      case '2':
      case '1':
        filtered = filtered.filter(
          review => review.rating === parseInt(selectedFilter),
        );
        break;
      case 'with-response':
        filtered = filtered.filter(review => review.businessResponse);
        break;
      case 'with-photos':
        filtered = filtered.filter(
          review => review.images && review.images.length > 0,
        );
        break;
    }

    return filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  };

  const handleEditReview = review => {
    Alert.alert('Edit Review', 'Would you like to edit this review?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Edit', onPress: () => console.log('Editing review:', review.id)},
    ]);
  };

  const handleDeleteReview = review => {
    Alert.alert(
      'Delete Review',
      'Are you sure you want to delete this review? This action cannot be undone.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setReviews(prev => prev.filter(r => r.id !== review.id));
            Alert.alert('Success', 'Review deleted successfully');
          },
        },
      ],
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const renderStarsRating = rating => {
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map(star => (
          <Icon
            key={star}
            name="star"
            size={16}
            color={star <= rating ? theme.colors.warning : theme.colors.border}
          />
        ))}
      </View>
    );
  };

  const renderStatsCard = () => (
    <Animated.View
      style={[
        styles.statsContainer,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.statsTitle, {color: theme.colors.text}]}>
        Review Statistics
      </Text>

      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <LinearGradient
            colors={theme.colors.gradientPrimary}
            style={styles.statIcon}>
            <Icon
              name="rate-review"
              size={24}
              color={theme.colors.textInverse}
            />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.total}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Total Reviews
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.warning, theme.colors.warningLight]}
            style={styles.statIcon}>
            <Icon name="star" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.average.toFixed(1)}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Avg Rating
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.success, theme.colors.successLight]}
            style={styles.statIcon}>
            <Icon name="thumb-up" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.helpful}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Helpful Votes
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.info, theme.colors.infoLight]}
            style={styles.statIcon}>
            <Icon name="reply" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.withResponse}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            With Response
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.accent, theme.colors.accentLight]}
            style={styles.statIcon}>
            <Icon name="photo" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.withPhotos}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            With Photos
          </Text>
        </View>
      </View>
    </Animated.View>
  );

  const renderReviewCard = ({item, index}) => {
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

    const formatDate = dateString => {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    };

    return (
      <Animated.View
        style={[
          styles.reviewCard,
          {
            backgroundColor: theme.colors.surface,
            opacity: fadeInAnim,
            transform: [{translateY: slideInAnim}],
          },
        ]}>
        {/* Business Info */}
        <TouchableOpacity
          style={styles.businessHeader}
          onPress={() =>
            navigation.navigate('BusinessDetail', {businessId: item.id})
          }>
          <Image
            source={{uri: item.businessImage}}
            style={styles.businessImage}
          />
          <View style={styles.businessInfo}>
            <Text
              style={[styles.businessName, {color: theme.colors.text}]}
              numberOfLines={1}>
              {item.businessName}
            </Text>
            <Text
              style={[styles.reviewDate, {color: theme.colors.textSecondary}]}>
              Reviewed on {formatDate(item.date)}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.moreButton}
            onPress={() => {
              setSelectedReview(item);
              setShowReviewModal(true);
            }}>
            <Icon
              name="more-vert"
              size={20}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Rating */}
        <View style={styles.ratingContainer}>
          {renderStarsRating(item.rating)}
          <Text style={[styles.ratingText, {color: theme.colors.text}]}>
            {item.rating}.0
          </Text>
        </View>

        {/* Review Comment */}
        <Text style={[styles.reviewComment, {color: theme.colors.text}]}>
          {item.comment}
        </Text>

        {/* Review Images */}
        {item.images && item.images.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.imagesContainer}>
            {item.images.map((image, idx) => (
              <TouchableOpacity key={idx} style={styles.reviewImageContainer}>
                <Image source={{uri: image}} style={styles.reviewImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Business Response */}
        {item.businessResponse && (
          <View
            style={[
              styles.businessResponse,
              {backgroundColor: theme.colors.background},
            ]}>
            <View style={styles.responseHeader}>
              <Icon name="business" size={16} color={theme.colors.primary} />
              <Text
                style={[styles.responseLabel, {color: theme.colors.primary}]}>
                Business Response
              </Text>
            </View>
            <Text style={[styles.responseText, {color: theme.colors.text}]}>
              {item.businessResponse}
            </Text>
          </View>
        )}

        {/* Review Actions */}
        <View style={styles.reviewActions}>
          <View style={styles.helpfulContainer}>
            <Icon name="thumb-up" size={16} color={theme.colors.success} />
            <Text
              style={[styles.helpfulText, {color: theme.colors.textSecondary}]}>
              {item.helpful} found this helpful
            </Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                {backgroundColor: theme.colors.primaryLight},
              ]}
              onPress={() => handleEditReview(item)}>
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
                {backgroundColor: theme.colors.errorLight},
              ]}
              onPress={() => handleDeleteReview(item)}>
              <Icon name="delete" size={16} color={theme.colors.error} />
              <Text
                style={[styles.actionButtonText, {color: theme.colors.error}]}>
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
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
              Filter Reviews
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

  const renderReviewModal = () => (
    <Modal
      visible={showReviewModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowReviewModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Review Actions
            </Text>
            <TouchableOpacity onPress={() => setShowReviewModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.reviewActionOptions}>
            <TouchableOpacity
              style={styles.reviewActionOption}
              onPress={() => {
                setShowReviewModal(false);
                handleEditReview(selectedReview);
              }}>
              <Icon name="edit" size={20} color={theme.colors.primary} />
              <Text
                style={[styles.reviewActionText, {color: theme.colors.text}]}>
                Edit Review
              </Text>
              <Icon
                name="chevron-right"
                size={20}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.reviewActionOption}
              onPress={() => {
                setShowReviewModal(false);
                console.log('Share review:', selectedReview?.id);
              }}>
              <Icon name="share" size={20} color={theme.colors.info} />
              <Text
                style={[styles.reviewActionText, {color: theme.colors.text}]}>
                Share Review
              </Text>
              <Icon
                name="chevron-right"
                size={20}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.reviewActionOption}
              onPress={() => {
                setShowReviewModal(false);
                handleDeleteReview(selectedReview);
              }}>
              <Icon name="delete" size={20} color={theme.colors.error} />
              <Text
                style={[styles.reviewActionText, {color: theme.colors.text}]}>
                Delete Review
              </Text>
              <Icon
                name="chevron-right"
                size={20}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>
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
          My Reviews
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
            placeholder="Search your reviews..."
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

        {/* Reviews List */}
        <FlatList
          data={getFilteredReviews()}
          renderItem={renderReviewCard}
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
                name="rate-review"
                size={64}
                color={theme.colors.textSecondary}
              />
              <Text style={[styles.emptyTitle, {color: theme.colors.text}]}>
                No reviews found
              </Text>
              <Text
                style={[
                  styles.emptySubtitle,
                  {color: theme.colors.textSecondary},
                ]}>
                Start reviewing businesses to see them here
              </Text>
            </View>
          )}
        />
      </Animated.View>

      {renderFilterModal()}
      {renderReviewModal()}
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
  reviewCard: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  businessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  businessImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: SIZES.padding,
  },
  businessInfo: {
    flex: 1,
  },
  businessName: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
    marginBottom: SIZES.base / 2,
  },
  reviewDate: {
    fontSize: SIZES.caption,
  },
  moreButton: {
    padding: SIZES.base / 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: SIZES.base,
  },
  ratingText: {
    fontSize: SIZES.body3,
    fontWeight: '600',
  },
  reviewComment: {
    fontSize: SIZES.body3,
    lineHeight: 22,
    marginBottom: SIZES.base,
  },
  imagesContainer: {
    marginBottom: SIZES.base,
  },
  reviewImageContainer: {
    marginRight: SIZES.base,
  },
  reviewImage: {
    width: 80,
    height: 80,
    borderRadius: SIZES.radius,
  },
  businessResponse: {
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginBottom: SIZES.base,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.base / 2,
  },
  responseLabel: {
    fontSize: SIZES.body4,
    fontWeight: '600',
    marginLeft: SIZES.base / 2,
  },
  responseText: {
    fontSize: SIZES.body4,
    lineHeight: 20,
  },
  reviewActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  helpfulContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpfulText: {
    fontSize: SIZES.caption,
    marginLeft: SIZES.base / 2,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base / 2,
    borderRadius: SIZES.radius / 2,
    marginLeft: SIZES.base,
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
  reviewActionOptions: {
    marginBottom: SIZES.padding,
  },
  reviewActionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.padding,
    paddingHorizontal: SIZES.base,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.base / 2,
  },
  reviewActionText: {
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
  },
});

export default MyReviewsScreen;
