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
  Alert,
  Animated,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {useNavigation} from '@react-navigation/native';

const SupportScreen = () => {
  const {theme, isDarkMode} = useTheme();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [selectedCategory, setSelectedCategory] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('user@punjabiPages.com');

  const supportCategories = [
    {id: 'technical', title: 'Technical Issues', icon: 'bug-report'},
    {id: 'billing', title: 'Billing & Payments', icon: 'payment'},
    {id: 'account', title: 'Account Management', icon: 'account-circle'},
    {id: 'listing', title: 'Business Listing', icon: 'business'},
    {id: 'general', title: 'General Inquiry', icon: 'help'},
  ];

  const faqItems = [
    {
      question: 'How do I list my business?',
      answer:
        'Go to the "List My Business" section in your account menu and fill out the required information.',
    },
    {
      question: 'How can I update my business information?',
      answer:
        'Navigate to "My Listings" and select the business you want to edit.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and bank transfers.',
    },
    {
      question: 'How do I cancel my subscription?',
      answer:
        'Go to "My Subscriptions" and select the subscription you want to cancel.',
    },
  ];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSubmitTicket = () => {
    if (!selectedCategory || !message.trim()) {
      Alert.alert('Error', 'Please select a category and enter your message.');
      return;
    }
    Alert.alert(
      'Success',
      "Your support ticket has been submitted. We'll get back to you within 24 hours.",
    );
    setSelectedCategory('');
    setMessage('');
  };

  const handleContactMethod = method => {
    switch (method) {
      case 'phone':
        Linking.openURL('tel:+1-800-PUNJABI');
        break;
      case 'email':
        Linking.openURL('mailto:support@punjabiPages.com');
        break;
      case 'chat':
        Alert.alert('Live Chat', 'Live chat feature coming soon!');
        break;
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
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
          Support
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Quick Contact */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Quick Contact
            </Text>

            <View style={styles.contactMethods}>
              <TouchableOpacity
                onPress={() => handleContactMethod('phone')}
                style={[
                  styles.contactMethod,
                  {backgroundColor: theme.colors.background},
                ]}>
                <Icon name="phone" size={24} color={theme.colors.primary} />
                <Text
                  style={[
                    styles.contactMethodText,
                    {color: theme.colors.text},
                  ]}>
                  Call Us
                </Text>
                <Text
                  style={[
                    styles.contactMethodDetail,
                    {color: theme.colors.textSecondary},
                  ]}>
                  +1-800-PUNJABI
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleContactMethod('email')}
                style={[
                  styles.contactMethod,
                  {backgroundColor: theme.colors.background},
                ]}>
                <Icon name="email" size={24} color={theme.colors.primary} />
                <Text
                  style={[
                    styles.contactMethodText,
                    {color: theme.colors.text},
                  ]}>
                  Email Us
                </Text>
                <Text
                  style={[
                    styles.contactMethodDetail,
                    {color: theme.colors.textSecondary},
                  ]}>
                  support@punjabiPages.com
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleContactMethod('chat')}
                style={[
                  styles.contactMethod,
                  {backgroundColor: theme.colors.background},
                ]}>
                <Icon name="chat" size={24} color={theme.colors.primary} />
                <Text
                  style={[
                    styles.contactMethodText,
                    {color: theme.colors.text},
                  ]}>
                  Live Chat
                </Text>
                <Text
                  style={[
                    styles.contactMethodDetail,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Available 24/7
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Submit Ticket */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Submit Support Ticket
            </Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Email Address
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Category
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.categoryContainer}>
                  {supportCategories.map(category => (
                    <TouchableOpacity
                      key={category.id}
                      onPress={() => setSelectedCategory(category.id)}
                      style={[
                        styles.categoryChip,
                        selectedCategory === category.id && {
                          backgroundColor: theme.colors.primary,
                        },
                      ]}>
                      <Icon
                        name={category.icon}
                        size={16}
                        color={
                          selectedCategory === category.id
                            ? theme.colors.textInverse
                            : theme.colors.text
                        }
                      />
                      <Text
                        style={[
                          styles.categoryText,
                          {
                            color:
                              selectedCategory === category.id
                                ? theme.colors.textInverse
                                : theme.colors.text,
                          },
                        ]}>
                        {category.title}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, {color: theme.colors.text}]}>
                Message
              </Text>
              <TextInput
                style={[
                  styles.textArea,
                  {
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                value={message}
                onChangeText={setMessage}
                placeholder="Describe your issue or question..."
                placeholderTextColor={theme.colors.textSecondary}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity onPress={handleSubmitTicket} activeOpacity={0.8}>
              <LinearGradient
                colors={theme.colors.gradientPrimary}
                style={styles.submitButton}>
                <Text
                  style={[
                    styles.submitButtonText,
                    {color: theme.colors.textInverse},
                  ]}>
                  Submit Ticket
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* FAQ */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Frequently Asked Questions
            </Text>

            {faqItems.map((item, index) => (
              <View key={index} style={styles.faqItem}>
                <Text style={[styles.faqQuestion, {color: theme.colors.text}]}>
                  {item.question}
                </Text>
                <Text
                  style={[
                    styles.faqAnswer,
                    {color: theme.colors.textSecondary},
                  ]}>
                  {item.answer}
                </Text>
              </View>
            ))}

            <TouchableOpacity style={styles.viewAllFaq}>
              <Text
                style={[styles.viewAllFaqText, {color: theme.colors.primary}]}>
                View All FAQs
              </Text>
              <Icon
                name="chevron-right"
                size={20}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Resources */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Helpful Resources
            </Text>

            <TouchableOpacity style={styles.resourceItem}>
              <Icon name="book" size={24} color={theme.colors.primary} />
              <View style={styles.resourceInfo}>
                <Text
                  style={[styles.resourceTitle, {color: theme.colors.text}]}>
                  User Guide
                </Text>
                <Text
                  style={[
                    styles.resourceDescription,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Complete guide to using PunjabiPages
                </Text>
              </View>
              <Icon
                name="chevron-right"
                size={24}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.resourceItem}>
              <Icon
                name="video-library"
                size={24}
                color={theme.colors.primary}
              />
              <View style={styles.resourceInfo}>
                <Text
                  style={[styles.resourceTitle, {color: theme.colors.text}]}>
                  Video Tutorials
                </Text>
                <Text
                  style={[
                    styles.resourceDescription,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Step-by-step video guides
                </Text>
              </View>
              <Icon
                name="chevron-right"
                size={24}
                color={theme.colors.textSecondary}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.resourceItem}>
              <Icon name="forum" size={24} color={theme.colors.primary} />
              <View style={styles.resourceInfo}>
                <Text
                  style={[styles.resourceTitle, {color: theme.colors.text}]}>
                  Community Forum
                </Text>
                <Text
                  style={[
                    styles.resourceDescription,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Connect with other users
                </Text>
              </View>
              <Icon
                name="chevron-right"
                size={24}
                color={theme.colors.textSecondary}
              />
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
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  contactMethods: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contactMethod: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginHorizontal: 5,
  },
  contactMethodText: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
    marginBottom: 4,
  },
  contactMethodDetail: {
    fontSize: 12,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    minHeight: 120,
  },
  categoryContainer: {
    flexDirection: 'row',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#F3F4F6',
  },
  categoryText: {
    fontSize: 14,
    marginLeft: 6,
  },
  submitButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  faqItem: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    lineHeight: 20,
  },
  viewAllFaq: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  viewAllFaqText: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: 5,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  resourceInfo: {
    flex: 1,
    marginLeft: 15,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  resourceDescription: {
    fontSize: 14,
  },
});

export default SupportScreen;
