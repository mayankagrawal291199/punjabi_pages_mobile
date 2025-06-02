import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Linking,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTheme} from '../contexts/ThemeContext';

const HelpScreen = ({navigation}) => {
  const {theme} = useTheme();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const faqData = [
    {
      id: '1',
      question: 'How do I create a business listing?',
      answer:
        'To create a business listing, go to the "Add Listing" section from your profile menu. Fill in all the required information including business name, description, contact details, and location. Once submitted, your listing will be reviewed and published within 24-48 hours.',
      category: 'listings',
    },
    {
      id: '2',
      question: 'How can I edit my existing listing?',
      answer:
        'You can edit your listing by going to "My Listings" from your profile, selecting the listing you want to edit, and clicking the edit button. You can update all information including photos, business hours, and contact details.',
      category: 'listings',
    },
    {
      id: '3',
      question: 'Why is my listing not showing up in search results?',
      answer:
        'Your listing might not appear in search results for several reasons: it may still be under review, you might need to verify your business information, or your listing might need more complete information. Ensure all required fields are filled and your business is verified.',
      category: 'listings',
    },
    {
      id: '4',
      question: 'How do I reset my password?',
      answer:
        'To reset your password, go to the login screen and tap "Forgot Password". Enter your email address and you\'ll receive a password reset link. Follow the instructions in the email to create a new password.',
      category: 'account',
    },
    {
      id: '5',
      question: 'Can I have multiple business listings?',
      answer:
        'Yes, you can create multiple business listings under one account. Each listing will be managed separately and you can track their performance individually through the analytics dashboard.',
      category: 'general',
    },
    {
      id: '6',
      question: 'How do I respond to customer reviews?',
      answer:
        'You can respond to reviews by going to "My Reviews" section in your profile. Click on any review to write a professional response. This helps build trust with potential customers and shows you care about feedback.',
      category: 'listings',
    },
    {
      id: '7',
      question: 'What are the subscription plans available?',
      answer:
        'We offer Basic (free), Premium ($9.99/month), and Business ($19.99/month) plans. Premium includes featured listings and priority support, while Business adds advanced analytics and multiple listing management tools.',
      category: 'billing',
    },
    {
      id: '8',
      question: 'How do I cancel my subscription?',
      answer:
        'You can cancel your subscription anytime by going to "Subscription" in your profile settings. Your premium features will remain active until the end of your current billing period.',
      category: 'billing',
    },
  ];

  const categories = [
    {key: 'all', label: 'All', icon: 'help'},
    {key: 'general', label: 'General', icon: 'info'},
    {key: 'listings', label: 'Listings', icon: 'business'},
    {key: 'account', label: 'Account', icon: 'person'},
    {key: 'billing', label: 'Billing', icon: 'payment'},
  ];

  const contactOptions = [
    {
      title: 'Email Support',
      subtitle: 'Get help via email',
      icon: 'email',
      action: () => Linking.openURL('mailto:support@punjabipages.com'),
    },
    {
      title: 'Phone Support',
      subtitle: 'Call us directly',
      icon: 'phone',
      action: () => Linking.openURL('tel:+1234567890'),
    },
    {
      title: 'Live Chat',
      subtitle: 'Chat with our team',
      icon: 'chat',
      action: () => Alert.alert('Live Chat', 'Live chat feature coming soon!'),
    },
    {
      title: 'Community Forum',
      subtitle: 'Join the discussion',
      icon: 'forum',
      action: () => Linking.openURL('https://community.punjabipages.com'),
    },
  ];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const filteredFAQs =
    selectedCategory === 'all'
      ? faqData
      : faqData.filter(faq => faq.category === selectedCategory);

  const toggleFAQ = id => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const renderHeader = () => (
    <Animated.View
      style={[
        styles.header,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color={theme.colors.text} />
      </TouchableOpacity>
      <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
        Help & Support
      </Text>
      <View style={styles.headerSpacer} />
    </Animated.View>
  );

  const renderWelcomeSection = () => (
    <Animated.View
      style={[
        styles.welcomeSection,
        {backgroundColor: theme.colors.primary, opacity: fadeAnim},
      ]}>
      <Icon name="support-agent" size={48} color={theme.colors.textInverse} />
      <Text style={[styles.welcomeTitle, {color: theme.colors.textInverse}]}>
        How can we help you?
      </Text>
      <Text style={[styles.welcomeSubtitle, {color: theme.colors.textInverse}]}>
        Find answers to common questions or get in touch with our support team
      </Text>
    </Animated.View>
  );

  const renderQuickActions = () => (
    <Animated.View
      style={[
        styles.quickActionsSection,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
        Quick Actions
      </Text>

      <View style={styles.quickActionsGrid}>
        <TouchableOpacity
          style={[
            styles.quickActionCard,
            {backgroundColor: theme.colors.background},
          ]}
          onPress={() => navigation.navigate('MyListings')}>
          <Icon name="business" size={32} color={theme.colors.primary} />
          <Text style={[styles.quickActionTitle, {color: theme.colors.text}]}>
            Manage Listings
          </Text>
          <Text
            style={[
              styles.quickActionSubtitle,
              {color: theme.colors.textSecondary},
            ]}>
            Edit your business listings
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.quickActionCard,
            {backgroundColor: theme.colors.background},
          ]}
          onPress={() => navigation.navigate('MyReviews')}>
          <Icon name="rate-review" size={32} color={theme.colors.primary} />
          <Text style={[styles.quickActionTitle, {color: theme.colors.text}]}>
            View Reviews
          </Text>
          <Text
            style={[
              styles.quickActionSubtitle,
              {color: theme.colors.textSecondary},
            ]}>
            Manage customer feedback
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.quickActionCard,
            {backgroundColor: theme.colors.background},
          ]}
          onPress={() => navigation.navigate('MySubscriptions')}>
          <Icon name="subscriptions" size={32} color={theme.colors.primary} />
          <Text style={[styles.quickActionTitle, {color: theme.colors.text}]}>
            Subscriptions
          </Text>
          <Text
            style={[
              styles.quickActionSubtitle,
              {color: theme.colors.textSecondary},
            ]}>
            Manage your plans
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.quickActionCard,
            {backgroundColor: theme.colors.background},
          ]}
          onPress={() => navigation.navigate('PersonalDetails')}>
          <Icon name="account-circle" size={32} color={theme.colors.primary} />
          <Text style={[styles.quickActionTitle, {color: theme.colors.text}]}>
            Account Settings
          </Text>
          <Text
            style={[
              styles.quickActionSubtitle,
              {color: theme.colors.textSecondary},
            ]}>
            Update your profile
          </Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderCategoryTabs = () => (
    <Animated.View
      style={[
        styles.categorySection,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
        Frequently Asked Questions
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryTabs}>
        {categories.map(category => (
          <TouchableOpacity
            key={category.key}
            style={[
              styles.categoryTab,
              {
                backgroundColor:
                  selectedCategory === category.key
                    ? theme.colors.primary
                    : theme.colors.background,
              },
            ]}
            onPress={() => setSelectedCategory(category.key)}>
            <Icon
              name={category.icon}
              size={20}
              color={
                selectedCategory === category.key
                  ? theme.colors.textInverse
                  : theme.colors.textSecondary
              }
            />
            <Text
              style={[
                styles.categoryTabText,
                {
                  color:
                    selectedCategory === category.key
                      ? theme.colors.textInverse
                      : theme.colors.textSecondary,
                },
              ]}>
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Animated.View>
  );

  const renderFAQList = () => (
    <Animated.View
      style={[
        styles.faqSection,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      {filteredFAQs.map(faq => (
        <View
          key={faq.id}
          style={[styles.faqItem, {borderBottomColor: theme.colors.border}]}>
          <TouchableOpacity
            style={styles.faqQuestion}
            onPress={() => toggleFAQ(faq.id)}>
            <Text style={[styles.faqQuestionText, {color: theme.colors.text}]}>
              {faq.question}
            </Text>
            <Icon
              name={expandedFAQ === faq.id ? 'expand-less' : 'expand-more'}
              size={24}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>

          {expandedFAQ === faq.id && (
            <Animated.View style={styles.faqAnswer}>
              <Text
                style={[
                  styles.faqAnswerText,
                  {color: theme.colors.textSecondary},
                ]}>
                {faq.answer}
              </Text>
            </Animated.View>
          )}
        </View>
      ))}
    </Animated.View>
  );

  const renderContactSection = () => (
    <Animated.View
      style={[
        styles.contactSection,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
        Still Need Help?
      </Text>
      <Text
        style={[styles.sectionSubtitle, {color: theme.colors.textSecondary}]}>
        Get in touch with our support team
      </Text>

      <View style={styles.contactOptions}>
        {contactOptions.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.contactOption,
              {backgroundColor: theme.colors.background},
            ]}
            onPress={option.action}>
            <Icon name={option.icon} size={24} color={theme.colors.primary} />
            <View style={styles.contactOptionContent}>
              <Text
                style={[styles.contactOptionTitle, {color: theme.colors.text}]}>
                {option.title}
              </Text>
              <Text
                style={[
                  styles.contactOptionSubtitle,
                  {color: theme.colors.textSecondary},
                ]}>
                {option.subtitle}
              </Text>
            </View>
            <Icon
              name="chevron-right"
              size={24}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={
          theme.colors.background === '#121212'
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.colors.primary}
      />

      {renderHeader()}

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {renderWelcomeSection()}
        {renderQuickActions()}
        {renderCategoryTabs()}
        {renderFAQList()}
        {renderContactSection()}
      </ScrollView>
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
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  welcomeSection: {
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
  },
  quickActionsSection: {
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  quickActionSubtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  categorySection: {
    padding: 20,
    marginBottom: 20,
  },
  categoryTabs: {
    flexDirection: 'row',
  },
  categoryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  faqSection: {
    padding: 20,
    marginBottom: 20,
  },
  faqItem: {
    borderBottomWidth: 1,
    paddingVertical: 16,
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQuestionText: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 12,
  },
  faqAnswer: {
    marginTop: 12,
    paddingTop: 12,
  },
  faqAnswerText: {
    fontSize: 14,
    lineHeight: 20,
  },
  contactSection: {
    padding: 20,
    marginBottom: 20,
  },
  contactOptions: {
    gap: 12,
  },
  contactOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  contactOptionContent: {
    flex: 1,
    marginLeft: 16,
  },
  contactOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  contactOptionSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
});

export default HelpScreen;
