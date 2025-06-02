import React, {useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {useNavigation} from '@react-navigation/native';

const PrivacyPolicyScreen = () => {
  const {theme, isDarkMode} = useTheme();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const privacySections = [
    {
      title: 'Information We Collect',
      content: `We collect information you provide directly to us, such as when you create an account, list a business, or contact us for support. This may include:

• Personal information (name, email, phone number)
• Business information (business name, address, description)
• Payment information (processed securely through third-party providers)
• Usage data and analytics to improve our services`,
    },
    {
      title: 'How We Use Your Information',
      content: `We use the information we collect to:

• Provide, maintain, and improve our services
• Process transactions and send related information
• Send you technical notices and support messages
• Respond to your comments and questions
• Communicate with you about products, services, and events
• Monitor and analyze trends and usage`,
    },
    {
      title: 'Information Sharing',
      content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy:

• With your consent or at your direction
• To comply with legal obligations
• To protect our rights and prevent fraud
• With service providers who assist us in operating our platform
• In connection with a business transfer or acquisition`,
    },
    {
      title: 'Data Security',
      content: `We implement appropriate security measures to protect your personal information:

• Encryption of sensitive data in transit and at rest
• Regular security assessments and updates
• Access controls and authentication measures
• Secure data centers and infrastructure
• Employee training on data protection practices`,
    },
    {
      title: 'Your Rights and Choices',
      content: `You have certain rights regarding your personal information:

• Access and update your account information
• Request deletion of your personal data
• Opt out of marketing communications
• Control cookie preferences
• Request a copy of your data
• Contact us with privacy concerns`,
    },
    {
      title: 'Cookies and Tracking',
      content: `We use cookies and similar technologies to:

• Remember your preferences and settings
• Analyze how you use our services
• Provide personalized content and advertisements
• Improve our services and user experience

You can control cookie settings through your browser preferences.`,
    },
    {
      title: 'Third-Party Services',
      content: `Our app may contain links to third-party websites or integrate with third-party services:

• Payment processors (Stripe, PayPal)
• Analytics services (Google Analytics)
• Social media platforms
• Mapping services

These third parties have their own privacy policies, and we are not responsible for their practices.`,
    },
    {
      title: "Children's Privacy",
      content: `Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.`,
    },
    {
      title: 'Changes to This Policy',
      content: `We may update this privacy policy from time to time. We will notify you of any changes by:

• Posting the new policy on this page
• Sending you an email notification
• Displaying a notice in the app

Your continued use of our services after any changes constitutes acceptance of the updated policy.`,
    },
    {
      title: 'Contact Us',
      content: `If you have any questions about this privacy policy or our data practices, please contact us:

Email: privacy@punjabiPages.com
Phone: +1-800-PUNJABI
Address: 123 Privacy Street, Toronto, ON M5V 3A8

We will respond to your inquiry within 30 days.`,
    },
  ];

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
          Privacy Policy
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Introduction */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.introTitle, {color: theme.colors.text}]}>
              Your Privacy Matters
            </Text>
            <Text
              style={[styles.introText, {color: theme.colors.textSecondary}]}>
              At PunjabiPages, we are committed to protecting your privacy and
              ensuring the security of your personal information. This privacy
              policy explains how we collect, use, and safeguard your data.
            </Text>
            <Text
              style={[styles.lastUpdated, {color: theme.colors.textSecondary}]}>
              Last updated: January 15, 2024
            </Text>
          </View>

          {/* Privacy Sections */}
          {privacySections.map((section, index) => (
            <View
              key={index}
              style={[styles.section, {backgroundColor: theme.colors.surface}]}>
              <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
                {section.title}
              </Text>
              <Text
                style={[
                  styles.sectionContent,
                  {color: theme.colors.textSecondary},
                ]}>
                {section.content}
              </Text>
            </View>
          ))}

          {/* Footer */}
          <View
            style={[styles.footer, {backgroundColor: theme.colors.surface}]}>
            <Icon name="security" size={32} color={theme.colors.primary} />
            <Text style={[styles.footerTitle, {color: theme.colors.text}]}>
              We're Here to Help
            </Text>
            <Text
              style={[styles.footerText, {color: theme.colors.textSecondary}]}>
              If you have any questions about our privacy practices or need
              assistance with your data, don't hesitate to reach out to our
              privacy team.
            </Text>
            <TouchableOpacity
              style={[
                styles.contactButton,
                {borderColor: theme.colors.primary},
              ]}>
              <Text
                style={[
                  styles.contactButtonText,
                  {color: theme.colors.primary},
                ]}>
                Contact Privacy Team
              </Text>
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
    marginBottom: 15,
  },
  introTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  introText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 15,
  },
  lastUpdated: {
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  sectionContent: {
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    borderRadius: 16,
    padding: 30,
    marginBottom: 20,
  },
  footerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
    textAlign: 'center',
  },
  footerText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  contactButton: {
    borderWidth: 2,
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 30,
  },
  contactButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PrivacyPolicyScreen;
