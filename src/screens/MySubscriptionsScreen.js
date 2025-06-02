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
  FlatList,
  Modal,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';

// Sample subscription data
const sampleSubscriptions = [
  {
    id: 1,
    name: 'Premium Business Listing',
    description: 'Enhanced visibility and premium features for your business',
    price: 39.99,
    billingCycle: 'monthly',
    status: 'active',
    nextBilling: '2024-02-15',
    features: [
      'Featured placement in search results',
      'Unlimited photo gallery',
      'Priority customer support',
      'Advanced analytics dashboard',
      'Social media integration',
    ],
    autoRenew: true,
  },
  {
    id: 2,
    name: 'Community Newsletter',
    description: 'Weekly updates about Punjabi community events and news',
    price: 0,
    billingCycle: 'free',
    status: 'active',
    nextBilling: null,
    features: [
      'Weekly community newsletter',
      'Event notifications',
      'Community announcements',
      'Local business spotlights',
    ],
    autoRenew: true,
  },
  {
    id: 3,
    name: 'Business Analytics Pro',
    description:
      'Advanced analytics and insights for your business performance',
    price: 19.99,
    billingCycle: 'monthly',
    status: 'cancelled',
    nextBilling: '2024-01-30',
    features: [
      'Detailed visitor analytics',
      'Customer behavior insights',
      'Performance reports',
      'Competitor analysis',
      'Export data capabilities',
    ],
    autoRenew: false,
  },
];

const MySubscriptionsScreen = ({navigation}) => {
  const {theme} = useTheme();
  const [subscriptions, setSubscriptions] = useState(sampleSubscriptions);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const filterOptions = [
    {id: 'all', name: 'All Subscriptions', icon: 'list'},
    {id: 'active', name: 'Active', icon: 'check-circle'},
    {id: 'cancelled', name: 'Cancelled', icon: 'cancel'},
    {id: 'free', name: 'Free', icon: 'money-off'},
    {id: 'paid', name: 'Paid', icon: 'payment'},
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

  const getSubscriptionStats = () => {
    const total = subscriptions.length;
    const active = subscriptions.filter(sub => sub.status === 'active').length;
    const cancelled = subscriptions.filter(
      sub => sub.status === 'cancelled',
    ).length;
    const totalCost = subscriptions
      .filter(sub => sub.status === 'active' && sub.price > 0)
      .reduce((sum, sub) => sum + sub.price, 0);

    return {total, active, cancelled, totalCost};
  };

  const stats = getSubscriptionStats();

  const getFilteredSubscriptions = () => {
    let filtered = [...subscriptions];

    switch (selectedFilter) {
      case 'active':
        filtered = filtered.filter(sub => sub.status === 'active');
        break;
      case 'cancelled':
        filtered = filtered.filter(sub => sub.status === 'cancelled');
        break;
      case 'free':
        filtered = filtered.filter(sub => sub.price === 0);
        break;
      case 'paid':
        filtered = filtered.filter(sub => sub.price > 0);
        break;
    }

    return filtered;
  };

  const handleCancelSubscription = subscription => {
    Alert.alert(
      'Cancel Subscription',
      `Are you sure you want to cancel "${subscription.name}"? You will lose access to premium features.`,
      [
        {text: 'Keep Subscription', style: 'cancel'},
        {
          text: 'Cancel Subscription',
          style: 'destructive',
          onPress: () => {
            setSubscriptions(prev =>
              prev.map(sub =>
                sub.id === subscription.id
                  ? {...sub, status: 'cancelled', autoRenew: false}
                  : sub,
              ),
            );
            Alert.alert('Success', 'Subscription cancelled successfully');
          },
        },
      ],
    );
  };

  const handleReactivateSubscription = subscription => {
    Alert.alert(
      'Reactivate Subscription',
      `Would you like to reactivate "${subscription.name}"?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Reactivate',
          onPress: () => {
            setSubscriptions(prev =>
              prev.map(sub =>
                sub.id === subscription.id
                  ? {...sub, status: 'active', autoRenew: true}
                  : sub,
              ),
            );
            Alert.alert('Success', 'Subscription reactivated successfully');
          },
        },
      ],
    );
  };

  const handleToggleAutoRenew = subscription => {
    setSubscriptions(prev =>
      prev.map(sub =>
        sub.id === subscription.id ? {...sub, autoRenew: !sub.autoRenew} : sub,
      ),
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const formatDate = dateString => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = status => {
    switch (status) {
      case 'active':
        return theme.colors.success;
      case 'cancelled':
        return theme.colors.error;
      case 'expired':
        return theme.colors.warning;
      default:
        return theme.colors.textSecondary;
    }
  };

  const getStatusIcon = status => {
    switch (status) {
      case 'active':
        return 'check-circle';
      case 'cancelled':
        return 'cancel';
      case 'expired':
        return 'schedule';
      default:
        return 'help';
    }
  };

  const renderStatsCard = () => (
    <Animated.View
      style={[
        styles.statsContainer,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.statsTitle, {color: theme.colors.text}]}>
        Subscription Overview
      </Text>

      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <LinearGradient
            colors={theme.colors.gradientPrimary}
            style={styles.statIcon}>
            <Icon
              name="subscriptions"
              size={24}
              color={theme.colors.textInverse}
            />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.total}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Total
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
            colors={[theme.colors.error, theme.colors.errorLight]}
            style={styles.statIcon}>
            <Icon name="cancel" size={24} color={theme.colors.textInverse} />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            {stats.cancelled}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Cancelled
          </Text>
        </View>

        <View style={styles.statItem}>
          <LinearGradient
            colors={[theme.colors.warning, theme.colors.warningLight]}
            style={styles.statIcon}>
            <Icon
              name="attach-money"
              size={24}
              color={theme.colors.textInverse}
            />
          </LinearGradient>
          <Text style={[styles.statValue, {color: theme.colors.text}]}>
            ${stats.totalCost.toFixed(2)}
          </Text>
          <Text style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
            Monthly Cost
          </Text>
        </View>
      </View>
    </Animated.View>
  );

  const renderSubscriptionCard = ({item, index}) => {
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

    return (
      <Animated.View
        style={[
          styles.subscriptionCard,
          {
            backgroundColor: theme.colors.surface,
            opacity: fadeInAnim,
            transform: [{translateY: slideInAnim}],
          },
        ]}>
        {/* Header */}
        <View style={styles.cardHeader}>
          <View style={styles.subscriptionInfo}>
            <Text style={[styles.subscriptionName, {color: theme.colors.text}]}>
              {item.name}
            </Text>
            <Text
              style={[
                styles.subscriptionDescription,
                {color: theme.colors.textSecondary},
              ]}>
              {item.description}
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              {backgroundColor: getStatusColor(item.status)},
            ]}>
            <Icon name={getStatusIcon(item.status)} size={12} color="#FFFFFF" />
            <Text style={styles.statusText}>
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </Text>
          </View>
        </View>

        {/* Pricing */}
        <View style={styles.pricingContainer}>
          <Text style={[styles.price, {color: theme.colors.primary}]}>
            {item.price === 0 ? 'FREE' : `$${item.price.toFixed(2)}`}
          </Text>
          {item.price > 0 && (
            <Text
              style={[
                styles.billingCycle,
                {color: theme.colors.textSecondary},
              ]}>
              /{item.billingCycle}
            </Text>
          )}
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <Text style={[styles.featuresTitle, {color: theme.colors.text}]}>
            Features:
          </Text>
          {item.features.slice(0, 3).map((feature, idx) => (
            <View key={idx} style={styles.featureItem}>
              <Icon name="check" size={14} color={theme.colors.success} />
              <Text
                style={[
                  styles.featureText,
                  {color: theme.colors.textSecondary},
                ]}>
                {feature}
              </Text>
            </View>
          ))}
          {item.features.length > 3 && (
            <Text style={[styles.moreFeatures, {color: theme.colors.primary}]}>
              +{item.features.length - 3} more features
            </Text>
          )}
        </View>

        {/* Billing Info */}
        {item.status === 'active' && item.nextBilling && (
          <View style={styles.billingInfo}>
            <Icon name="schedule" size={16} color={theme.colors.info} />
            <Text
              style={[styles.billingText, {color: theme.colors.textSecondary}]}>
              Next billing: {formatDate(item.nextBilling)}
            </Text>
          </View>
        )}

        {/* Auto-renew toggle */}
        {item.status === 'active' && item.price > 0 && (
          <View style={styles.autoRenewContainer}>
            <Text style={[styles.autoRenewLabel, {color: theme.colors.text}]}>
              Auto-renew
            </Text>
            <TouchableOpacity
              style={[
                styles.autoRenewToggle,
                {
                  backgroundColor: item.autoRenew
                    ? theme.colors.success
                    : theme.colors.border,
                },
              ]}
              onPress={() => handleToggleAutoRenew(item)}>
              <View
                style={[
                  styles.autoRenewThumb,
                  {
                    backgroundColor: '#FFFFFF',
                    transform: [{translateX: item.autoRenew ? 20 : 2}],
                  },
                ]}
              />
            </TouchableOpacity>
          </View>
        )}

        {/* Actions */}
        <View style={styles.cardActions}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              {backgroundColor: theme.colors.primaryLight},
            ]}
            onPress={() => {
              setSelectedSubscription(item);
              setShowSubscriptionModal(true);
            }}>
            <Icon name="info" size={16} color={theme.colors.primary} />
            <Text
              style={[styles.actionButtonText, {color: theme.colors.primary}]}>
              Details
            </Text>
          </TouchableOpacity>

          {item.status === 'active' && item.price > 0 ? (
            <TouchableOpacity
              style={[
                styles.actionButton,
                {backgroundColor: theme.colors.errorLight},
              ]}
              onPress={() => handleCancelSubscription(item)}>
              <Icon name="cancel" size={16} color={theme.colors.error} />
              <Text
                style={[styles.actionButtonText, {color: theme.colors.error}]}>
                Cancel
              </Text>
            </TouchableOpacity>
          ) : item.status === 'cancelled' ? (
            <TouchableOpacity
              style={[
                styles.actionButton,
                {backgroundColor: theme.colors.successLight},
              ]}
              onPress={() => handleReactivateSubscription(item)}>
              <Icon name="refresh" size={16} color={theme.colors.success} />
              <Text
                style={[
                  styles.actionButtonText,
                  {color: theme.colors.success},
                ]}>
                Reactivate
              </Text>
            </TouchableOpacity>
          ) : null}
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
              Filter Subscriptions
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

  const renderSubscriptionModal = () => (
    <Modal
      visible={showSubscriptionModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowSubscriptionModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
              Subscription Details
            </Text>
            <TouchableOpacity onPress={() => setShowSubscriptionModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>

          {selectedSubscription && (
            <ScrollView style={styles.subscriptionDetails}>
              <Text style={[styles.detailName, {color: theme.colors.text}]}>
                {selectedSubscription.name}
              </Text>
              <Text
                style={[
                  styles.detailDescription,
                  {color: theme.colors.textSecondary},
                ]}>
                {selectedSubscription.description}
              </Text>

              <View style={styles.detailSection}>
                <Text
                  style={[
                    styles.detailSectionTitle,
                    {color: theme.colors.text},
                  ]}>
                  All Features:
                </Text>
                {selectedSubscription.features.map((feature, idx) => (
                  <View key={idx} style={styles.detailFeatureItem}>
                    <Icon name="check" size={16} color={theme.colors.success} />
                    <Text
                      style={[
                        styles.detailFeatureText,
                        {color: theme.colors.text},
                      ]}>
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.detailSection}>
                <Text
                  style={[
                    styles.detailSectionTitle,
                    {color: theme.colors.text},
                  ]}>
                  Billing Information:
                </Text>
                <Text
                  style={[
                    styles.detailText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Price:{' '}
                  {selectedSubscription.price === 0
                    ? 'FREE'
                    : `$${selectedSubscription.price.toFixed(2)}/${
                        selectedSubscription.billingCycle
                      }`}
                </Text>
                <Text
                  style={[
                    styles.detailText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Status:{' '}
                  {selectedSubscription.status.charAt(0).toUpperCase() +
                    selectedSubscription.status.slice(1)}
                </Text>
                {selectedSubscription.nextBilling && (
                  <Text
                    style={[
                      styles.detailText,
                      {color: theme.colors.textSecondary},
                    ]}>
                    Next Billing: {formatDate(selectedSubscription.nextBilling)}
                  </Text>
                )}
                <Text
                  style={[
                    styles.detailText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Auto-renew:{' '}
                  {selectedSubscription.autoRenew ? 'Enabled' : 'Disabled'}
                </Text>
              </View>
            </ScrollView>
          )}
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
          My Subscriptions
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

        {/* Subscriptions List */}
        <FlatList
          data={getFilteredSubscriptions()}
          renderItem={renderSubscriptionCard}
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
                name="subscriptions"
                size={64}
                color={theme.colors.textSecondary}
              />
              <Text style={[styles.emptyTitle, {color: theme.colors.text}]}>
                No subscriptions found
              </Text>
              <Text
                style={[
                  styles.emptySubtitle,
                  {color: theme.colors.textSecondary},
                ]}>
                Explore our premium features and subscribe to enhance your
                experience
              </Text>
              <TouchableOpacity
                style={[
                  styles.exploreButton,
                  {backgroundColor: theme.colors.primary},
                ]}
                onPress={() => navigation.navigate('BusinessListing')}>
                <Text
                  style={[
                    styles.exploreButtonText,
                    {color: theme.colors.textInverse},
                  ]}>
                  Explore Plans
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </Animated.View>

      {renderFilterModal()}
      {renderSubscriptionModal()}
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
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 25,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
  },
  filterButton: {
    marginLeft: 15,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  statsContainer: {
    borderRadius: 12,
    padding: 20,
    marginVertical: 10,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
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
    width: 48,
    height: 48,
    borderRadius: 24,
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
  listContainer: {
    paddingBottom: 40,
  },
  subscriptionCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  subscriptionInfo: {
    flex: 1,
    marginRight: 15,
  },
  subscriptionName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subscriptionDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  pricingContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 15,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  billingCycle: {
    fontSize: 16,
    marginLeft: 4,
  },
  featuresContainer: {
    marginBottom: 15,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  featureText: {
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
  },
  moreFeatures: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  billingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  billingText: {
    fontSize: 14,
    marginLeft: 8,
  },
  autoRenewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  autoRenewLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  autoRenewToggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  autoRenewThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 0.48,
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  filterOptions: {
    marginBottom: 20,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 5,
  },
  filterOptionText: {
    fontSize: 16,
    marginLeft: 15,
    flex: 1,
  },
  subscriptionDetails: {
    maxHeight: 400,
  },
  detailName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  detailDescription: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  detailSection: {
    marginBottom: 20,
  },
  detailSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  detailFeatureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailFeatureText: {
    fontSize: 16,
    marginLeft: 10,
    flex: 1,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  exploreButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MySubscriptionsScreen;
