import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Modal,
  TextInput,
  Alert,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../contexts/ThemeContext';

interface MyReviewsScreenProps {
  navigation: any;
}

interface Review {
  id: string;
  businessName: string;
  businessId: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  customerName: string;
  customerAvatar?: string;
  response?: {
    text: string;
    date: string;
  };
  isVerified: boolean;
  helpful: number;
  photos?: string[];
}

const MyReviewsScreen: React.FC<MyReviewsScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'responded' | 'pending'>('all');
  const [selectedSort, setSelectedSort] = useState<'newest' | 'oldest' | 'rating'>('newest');
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [responseText, setResponseText] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);

  const [reviews] = useState<Review[]>([
    {
      id: '1',
      businessName: 'Punjab Palace Restaurant',
      businessId: 'bp1',
      rating: 5,
      title: 'Excellent food and service!',
      comment: 'Had an amazing dinner here. The butter chicken was incredible and the naan was fresh and warm. Staff was very friendly and attentive. Will definitely come back!',
      date: '2024-01-15',
      customerName: 'Sarah Johnson',
      isVerified: true,
      helpful: 12,
      response: {
        text: 'Thank you so much for your wonderful review, Sarah! We\'re thrilled you enjoyed the butter chicken and naan. Looking forward to serving you again soon!',
        date: '2024-01-16'
      }
    },
    {
      id: '2',
      businessName: 'Sikh Community Center',
      businessId: 'scc1',
      rating: 4,
      title: 'Great community space',
      comment: 'Attended a cultural event here. The facilities are well-maintained and the community is very welcoming. Only minor issue was parking could be better.',
      date: '2024-01-10',
      customerName: 'Michael Chen',
      isVerified: true,
      helpful: 8,
    },
    {
      id: '3',
      businessName: 'Punjab Palace Restaurant',
      businessId: 'bp1',
      rating: 3,
      title: 'Good food, slow service',
      comment: 'The food was tasty but we had to wait quite a long time for our order. The restaurant was busy but could use more staff during peak hours.',
      date: '2024-01-08',
      customerName: 'Emma Wilson',
      isVerified: false,
      helpful: 5,
    },
    {
      id: '4',
      businessName: 'Guru Nanak Grocery',
      businessId: 'gng1',
      rating: 5,
      title: 'Best Indian grocery store!',
      comment: 'Amazing selection of spices, fresh vegetables, and authentic products. The owner is very knowledgeable and always helps me find what I need.',
      date: '2024-01-05',
      customerName: 'Preet Singh',
      isVerified: true,
      helpful: 15,
      response: {
        text: 'Thank you Preet! We really appreciate your loyalty and kind words. We\'re always here to help you find the best products.',
        date: '2024-01-06'
      }
    },
    {
      id: '5',
      businessName: 'Punjab Palace Restaurant',
      businessId: 'bp1',
      rating: 2,
      title: 'Disappointing experience',
      comment: 'Food was cold when it arrived and the flavors were bland. Expected much better based on other reviews. Service was also inattentive.',
      date: '2024-01-03',
      customerName: 'David Brown',
      isVerified: true,
      helpful: 3,
    },
  ]);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const filteredReviews = reviews.filter(review => {
    switch (selectedFilter) {
      case 'responded':
        return review.response;
      case 'pending':
        return !review.response;
      default:
        return true;
    }
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (selectedSort) {
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'rating':
        return b.rating - a.rating;
      default: // newest
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });

  const handleResponse = (review: Review) => {
    setSelectedReview(review);
    setResponseText(review.response?.text || '');
    setShowResponseModal(true);
  };

  const submitResponse = () => {
    if (!responseText.trim()) {
      Alert.alert('Error', 'Please enter a response');
      return;
    }

    // Simulate API call
    Alert.alert(
      'Success',
      'Your response has been posted successfully!',
      [{ text: 'OK', onPress: () => setShowResponseModal(false) }]
    );
  };

  const renderStars = (rating: number, size: number = 16) => {
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Icon
            key={star}
            name="star"
            size={size}
            color={star <= rating ? '#FFD700' : '#E0E0E0'}
          />
        ))}
      </View>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderHeader = () => (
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
        My Reviews
      </Text>
      <TouchableOpacity
        style={styles.filterButton}
        onPress={() => setShowFilterModal(true)}>
        <Icon name="filter-list" size={24} color={theme.colors.text} />
      </TouchableOpacity>
    </Animated.View>
  );

  const renderStats = () => {
    const totalReviews = reviews.length;
    const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;
    const respondedCount = reviews.filter(r => r.response).length;
    const pendingCount = reviews.filter(r => !r.response).length;

    return (
      <Animated.View
        style={[
          styles.statsContainer,
          { backgroundColor: theme.colors.surface, opacity: fadeAnim },
        ]}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {totalReviews}
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            Total Reviews
          </Text>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <View style={styles.ratingContainer}>
            <Text style={[styles.statValue, { color: theme.colors.text }]}>
              {averageRating.toFixed(1)}
            </Text>
            <Icon name="star" size={16} color="#FFD700" style={styles.starIcon} />
          </View>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            Average Rating
          </Text>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {respondedCount}
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            Responded
          </Text>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {pendingCount}
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            Pending
          </Text>
        </View>
      </Animated.View>
    );
  };

  const renderFilterTabs = () => (
    <Animated.View
      style={[
        styles.filterTabs,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      {[
        { key: 'all', label: 'All Reviews', count: reviews.length },
        { key: 'pending', label: 'Pending', count: reviews.filter(r => !r.response).length },
        { key: 'responded', label: 'Responded', count: reviews.filter(r => r.response).length },
      ].map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[
            styles.filterTab,
            selectedFilter === tab.key && {
              backgroundColor: theme.colors.primary,
            },
          ]}
          onPress={() => setSelectedFilter(tab.key as any)}>
          <Text
            style={[
              styles.filterTabText,
              {
                color: selectedFilter === tab.key
                  ? theme.colors.textInverse
                  : theme.colors.text,
              },
            ]}>
            {tab.label}
          </Text>
          <View
            style={[
              styles.filterTabBadge,
              {
                backgroundColor: selectedFilter === tab.key
                  ? theme.colors.textInverse
                  : theme.colors.primary,
              },
            ]}>
            <Text
              style={[
                styles.filterTabBadgeText,
                {
                  color: selectedFilter === tab.key
                    ? theme.colors.primary
                    : theme.colors.textInverse,
                },
              ]}>
              {tab.count}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );

  const renderReviewCard = ({ item: review }: { item: Review }) => (
    <Animated.View
      style={[
        styles.reviewCard,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      <View style={styles.reviewHeader}>
        <View style={styles.businessInfo}>
          <Text style={[styles.businessName, { color: theme.colors.text }]}>
            {review.businessName}
          </Text>
          <Text style={[styles.reviewDate, { color: theme.colors.textSecondary }]}>
            {formatDate(review.date)}
          </Text>
        </View>
        <View style={styles.ratingBadge}>
          {renderStars(review.rating, 14)}
        </View>
      </View>

      <View style={styles.customerInfo}>
        <View style={styles.customerDetails}>
          <Text style={[styles.customerName, { color: theme.colors.text }]}>
            {review.customerName}
          </Text>
          {review.isVerified && (
            <View style={styles.verifiedBadge}>
              <Icon name="verified" size={12} color="#4CAF50" />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          )}
        </View>
        <View style={styles.helpfulContainer}>
          <Icon name="thumb-up" size={12} color={theme.colors.textSecondary} />
          <Text style={[styles.helpfulText, { color: theme.colors.textSecondary }]}>
            {review.helpful}
          </Text>
        </View>
      </View>

      <Text style={[styles.reviewTitle, { color: theme.colors.text }]}>
        {review.title}
      </Text>

      <Text style={[styles.reviewComment, { color: theme.colors.textSecondary }]}>
        {review.comment}
      </Text>

      {review.response ? (
        <View style={[styles.responseContainer, { backgroundColor: theme.colors.background }]}>
          <View style={styles.responseHeader}>
            <Icon name="reply" size={16} color={theme.colors.primary} />
            <Text style={[styles.responseLabel, { color: theme.colors.primary }]}>
              Your Response
            </Text>
            <Text style={[styles.responseDate, { color: theme.colors.textSecondary }]}>
              {formatDate(review.response.date)}
            </Text>
          </View>
          <Text style={[styles.responseText, { color: theme.colors.text }]}>
            {review.response.text}
          </Text>
          <TouchableOpacity
            style={styles.editResponseButton}
            onPress={() => handleResponse(review)}>
            <Icon name="edit" size={14} color={theme.colors.primary} />
            <Text style={[styles.editResponseText, { color: theme.colors.primary }]}>
              Edit Response
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.respondButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => handleResponse(review)}>
          <Icon name="reply" size={16} color={theme.colors.textInverse} />
          <Text style={[styles.respondButtonText, { color: theme.colors.textInverse }]}>
            Respond to Review
          </Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );

  const renderResponseModal = () => (
    <Modal
      visible={showResponseModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowResponseModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              {selectedReview?.response ? 'Edit Response' : 'Respond to Review'}
            </Text>
            <TouchableOpacity onPress={() => setShowResponseModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          {selectedReview && (
            <View style={styles.modalBody}>
              <View style={[styles.originalReview, { backgroundColor: theme.colors.background }]}>
                <Text style={[styles.originalReviewLabel, { color: theme.colors.textSecondary }]}>
                  Original Review:
                </Text>
                <Text style={[styles.originalReviewText, { color: theme.colors.text }]}>
                  "{selectedReview.comment}"
                </Text>
                <Text style={[styles.originalReviewAuthor, { color: theme.colors.textSecondary }]}>
                  - {selectedReview.customerName}
                </Text>
              </View>

              <Text style={[styles.responseInputLabel, { color: theme.colors.text }]}>
                Your Response:
              </Text>
              <TextInput
                style={[
                  styles.responseInput,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                value={responseText}
                onChangeText={setResponseText}
                placeholder="Write a professional and helpful response..."
                placeholderTextColor={theme.colors.textSecondary}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />

              <Text style={[styles.responseHint, { color: theme.colors.textSecondary }]}>
                💡 Tip: Thank the customer, address their concerns, and invite them back if appropriate.
              </Text>
            </View>
          )}

          <View style={styles.modalActions}>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: theme.colors.border }]}
              onPress={() => setShowResponseModal(false)}>
              <Text style={[styles.modalButtonText, { color: theme.colors.text }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: theme.colors.primary }]}
              onPress={submitResponse}>
              <Text style={[styles.modalButtonText, { color: theme.colors.textInverse }]}>
                {selectedReview?.response ? 'Update Response' : 'Post Response'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderFilterModal = () => (
    <Modal
      visible={showFilterModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowFilterModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.filterModalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              Sort & Filter
            </Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.filterSection}>
            <Text style={[styles.filterSectionTitle, { color: theme.colors.text }]}>
              Sort by:
            </Text>
            {[
              { key: 'newest', label: 'Newest First' },
              { key: 'oldest', label: 'Oldest First' },
              { key: 'rating', label: 'Highest Rating' },
            ].map((option) => (
              <TouchableOpacity
                key={option.key}
                style={styles.filterOption}
                onPress={() => setSelectedSort(option.key as any)}>
                <Text style={[styles.filterOptionText, { color: theme.colors.text }]}>
                  {option.label}
                </Text>
                <Icon
                  name={selectedSort === option.key ? 'radio-button-checked' : 'radio-button-unchecked'}
                  size={20}
                  color={theme.colors.primary}
                />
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

      {renderHeader()}
      {renderStats()}
      {renderFilterTabs()}

      <FlatList
        data={sortedReviews}
        keyExtractor={(item) => item.id}
        renderItem={renderReviewCard}
        contentContainerStyle={styles.reviewsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="rate-review" size={64} color={theme.colors.textSecondary} />
            <Text style={[styles.emptyStateText, { color: theme.colors.textSecondary }]}>
              No reviews found
            </Text>
          </View>
        }
      />

      {renderResponseModal()}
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
  filterButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    marginHorizontal: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    marginLeft: 4,
  },
  filterTabs: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 12,
    padding: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  filterTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 6,
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '600',
  },
  filterTabBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  filterTabBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  reviewsList: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  reviewCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  businessInfo: {
    flex: 1,
  },
  businessName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  reviewDate: {
    fontSize: 12,
    marginTop: 2,
  },
  ratingBadge: {
    marginLeft: 12,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  customerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  customerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '500',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  verifiedText: {
    fontSize: 10,
    color: '#4CAF50',
    fontWeight: '500',
  },
  helpfulContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  helpfulText: {
    fontSize: 12,
  },
  reviewTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  reviewComment: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  responseContainer: {
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  responseLabel: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  responseDate: {
    fontSize: 10,
  },
  responseText: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  editResponseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
  },
  editResponseText: {
    fontSize: 12,
    fontWeight: '500',
  },
  respondButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 6,
  },
  respondButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  filterModalContent: {
    width: '90%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  modalBody: {
    padding: 20,
  },
  originalReview: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  originalReviewLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  originalReviewText: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 6,
  },
  originalReviewAuthor: {
    fontSize: 12,
    textAlign: 'right',
  },
  responseInputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  responseInput: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    textAlignVertical: 'top',
    minHeight: 100,
    marginBottom: 12,
  },
  responseHint: {
    fontSize: 12,
    lineHeight: 16,
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  filterSection: {
    padding: 20,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  filterOptionText: {
    fontSize: 14,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    marginTop: 16,
  },
});

export default MyReviewsScreen; 