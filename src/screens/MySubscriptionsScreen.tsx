import React, { useState, useRef, useEffect } from 'react';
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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';

interface Subscription {
  id: string;
  name: string;
  type: 'basic' | 'premium' | 'enterprise';
  price: string;
  status: 'active' | 'expired' | 'cancelled';
  renewalDate: string;
  features: string[];
}

const MySubscriptionsScreen = () => {
  const { theme, isDarkMode } = useTheme();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [subscriptions] = useState<Subscription[]>([
    {
      id: '1',
      name: 'Premium Business Listing',
      type: 'premium',
      price: '$29.99/month',
      status: 'active',
      renewalDate: '2024-02-15',
      features: ['Priority listing', 'Analytics dashboard', 'Customer reviews', 'Photo gallery'],
    },
    {
      id: '2',
      name: 'Basic Listing',
      type: 'basic',
      price: '$9.99/month',
      status: 'expired',
      renewalDate: '2024-01-10',
      features: ['Basic listing', 'Contact information', 'Business hours'],
    },
  ]);

  const [availablePlans] = useState([
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '$9.99',
      period: 'month',
      features: ['Basic listing', 'Contact information', 'Business hours', 'Basic support'],
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: '$29.99',
      period: 'month',
      features: ['Everything in Basic', 'Priority listing', 'Analytics dashboard', 'Customer reviews', 'Photo gallery', 'Priority support'],
    },
    {
      id: 'enterprise',
      name: 'Enterprise Plan',
      price: '$99.99',
      period: 'month',
      features: ['Everything in Premium', 'Multiple locations', 'Advanced analytics', 'Custom branding', 'API access', 'Dedicated support'],
    },
  ]);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'expired':
        return '#F59E0B';
      case 'cancelled':
        return '#EF4444';
      default:
        return theme.colors.textSecondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return 'check-circle';
      case 'expired':
        return 'schedule';
      case 'cancelled':
        return 'cancel';
      default:
        return 'help';
    }
  };

  const handleManageSubscription = (subscription: Subscription) => {
    Alert.alert(
      'Manage Subscription',
      `What would you like to do with ${subscription.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Renew', onPress: () => Alert.alert('Renew', 'Subscription renewed!') },
        { text: 'Upgrade', onPress: () => Alert.alert('Upgrade', 'Navigate to upgrade options') },
      ]
    );
  };

  const handleSubscribeToPlan = (planId: string) => {
    Alert.alert('Subscribe', `Subscribe to ${planId} plan?`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar 
        backgroundColor={theme.colors.primary} 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
      />
      
      {/* Header */}
      <LinearGradient colors={theme.colors.gradientPrimary} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.textInverse }]}>
          My Subscriptions
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Current Subscriptions */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Current Subscriptions
            </Text>
            
            {subscriptions.map((subscription) => (
              <View key={subscription.id} style={[styles.subscriptionCard, { backgroundColor: theme.colors.surface }]}>
                <View style={styles.subscriptionHeader}>
                  <View style={styles.subscriptionInfo}>
                    <Text style={[styles.subscriptionName, { color: theme.colors.text }]}>
                      {subscription.name}
                    </Text>
                    <Text style={[styles.subscriptionPrice, { color: theme.colors.primary }]}>
                      {subscription.price}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(subscription.status)}20` }]}>
                    <Icon name={getStatusIcon(subscription.status)} size={16} color={getStatusColor(subscription.status)} />
                    <Text style={[styles.statusText, { color: getStatusColor(subscription.status) }]}>
                      {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                    </Text>
                  </View>
                </View>

                <Text style={[styles.renewalDate, { color: theme.colors.textSecondary }]}>
                  {subscription.status === 'active' ? 'Renews on' : 'Expired on'}: {subscription.renewalDate}
                </Text>

                <View style={styles.featuresContainer}>
                  {subscription.features.slice(0, 3).map((feature, index) => (
                    <View key={index} style={styles.featureItem}>
                      <Icon name="check" size={16} color={theme.colors.primary} />
                      <Text style={[styles.featureText, { color: theme.colors.textSecondary }]}>
                        {feature}
                      </Text>
                    </View>
                  ))}
                  {subscription.features.length > 3 && (
                    <Text style={[styles.moreFeatures, { color: theme.colors.textSecondary }]}>
                      +{subscription.features.length - 3} more features
                    </Text>
                  )}
                </View>

                <TouchableOpacity 
                  onPress={() => handleManageSubscription(subscription)}
                  style={[styles.manageButton, { borderColor: theme.colors.primary }]}
                >
                  <Text style={[styles.manageButtonText, { color: theme.colors.primary }]}>
                    Manage Subscription
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Available Plans */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Available Plans
            </Text>
            
            {availablePlans.map((plan) => (
              <View key={plan.id} style={[styles.planCard, { backgroundColor: theme.colors.surface }]}>
                <View style={styles.planHeader}>
                  <Text style={[styles.planName, { color: theme.colors.text }]}>
                    {plan.name}
                  </Text>
                  <View style={styles.planPricing}>
                    <Text style={[styles.planPrice, { color: theme.colors.primary }]}>
                      {plan.price}
                    </Text>
                    <Text style={[styles.planPeriod, { color: theme.colors.textSecondary }]}>
                      /{plan.period}
                    </Text>
                  </View>
                </View>

                <View style={styles.planFeatures}>
                  {plan.features.map((feature, index) => (
                    <View key={index} style={styles.planFeatureItem}>
                      <Icon name="check" size={16} color={theme.colors.primary} />
                      <Text style={[styles.planFeatureText, { color: theme.colors.textSecondary }]}>
                        {feature}
                      </Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity 
                  onPress={() => handleSubscribeToPlan(plan.id)}
                  activeOpacity={0.8}
                >
                  <LinearGradient colors={theme.colors.gradientPrimary} style={styles.subscribeButton}>
                    <Text style={[styles.subscribeButtonText, { color: theme.colors.textInverse }]}>
                      Subscribe to {plan.name}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Billing Information */}
          <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Billing Information
            </Text>
            
            <TouchableOpacity style={styles.billingItem}>
              <Icon name="credit-card" size={24} color={theme.colors.primary} />
              <View style={styles.billingInfo}>
                <Text style={[styles.billingTitle, { color: theme.colors.text }]}>
                  Payment Method
                </Text>
                <Text style={[styles.billingDetail, { color: theme.colors.textSecondary }]}>
                  •••• •••• •••• 1234
                </Text>
              </View>
              <Icon name="chevron-right" size={24} color={theme.colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.billingItem}>
              <Icon name="receipt" size={24} color={theme.colors.primary} />
              <View style={styles.billingInfo}>
                <Text style={[styles.billingTitle, { color: theme.colors.text }]}>
                  Billing History
                </Text>
                <Text style={[styles.billingDetail, { color: theme.colors.textSecondary }]}>
                  View past invoices
                </Text>
              </View>
              <Icon name="chevron-right" size={24} color={theme.colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Animated.View>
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
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subscriptionCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },
  subscriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  subscriptionInfo: {
    flex: 1,
  },
  subscriptionName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subscriptionPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  renewalDate: {
    fontSize: 14,
    marginBottom: 15,
  },
  featuresContainer: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    marginLeft: 8,
  },
  moreFeatures: {
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 5,
  },
  manageButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  manageButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  planCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  planPricing: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  planPrice: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  planPeriod: {
    fontSize: 16,
  },
  planFeatures: {
    marginBottom: 20,
  },
  planFeatureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  planFeatureText: {
    fontSize: 14,
    marginLeft: 8,
  },
  subscribeButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  subscribeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  billingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  billingInfo: {
    flex: 1,
    marginLeft: 15,
  },
  billingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  billingDetail: {
    fontSize: 14,
  },
});

export default MySubscriptionsScreen; 