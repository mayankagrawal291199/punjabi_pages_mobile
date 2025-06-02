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

const TermsConditionsScreen = () => {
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

  const termsSections = [
    {
      title: 'Acceptance of Terms',
      content: `By accessing and using PunjabiPages, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.

These terms apply to all users of the service, including without limitation users who are browsers, vendors, customers, merchants, and/or contributors of content.`,
    },
    {
      title: 'Use License',
      content: `Permission is granted to temporarily download one copy of PunjabiPages for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:

• Modify or copy the materials
• Use the materials for any commercial purpose or for any public display
• Attempt to reverse engineer any software contained in PunjabiPages
• Remove any copyright or other proprietary notations from the materials`,
    },
    {
      title: 'User Accounts',
      content: `When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for all activities that occur under your account.

You agree not to:
• Use another user's account without permission
• Create false identities or impersonate others
• Use automated systems to access the service
• Interfere with the security or integrity of the service`,
    },
    {
      title: 'Business Listings',
      content: `Users may submit business listings subject to the following conditions:

• All information must be accurate and truthful
• You must have authorization to list the business
• Content must not violate any laws or regulations
• We reserve the right to review, edit, or remove any listing
• Listings must comply with our content guidelines
• You are responsible for keeping your listing information current`,
    },
    {
      title: 'Payment Terms',
      content: `For paid services, the following terms apply:

• All fees are non-refundable unless otherwise stated
• Prices are subject to change with notice
• Payment is due immediately upon subscription
• Failure to pay may result in service suspension
• Refunds are processed according to our refund policy
• Disputed charges must be reported within 30 days`,
    },
    {
      title: 'Content Guidelines',
      content: `All content submitted to PunjabiPages must comply with our guidelines:

• No illegal, harmful, or offensive content
• No spam, misleading, or fraudulent information
• Respect intellectual property rights
• No harassment or discriminatory content
• Content must be relevant to the platform's purpose
• We reserve the right to remove non-compliant content`,
    },
    {
      title: 'Intellectual Property',
      content: `The service and its original content, features, and functionality are and will remain the exclusive property of PunjabiPages and its licensors. The service is protected by copyright, trademark, and other laws.

User-generated content remains the property of the user, but by submitting content, you grant us a license to use, display, and distribute that content on our platform.`,
    },
    {
      title: 'Privacy Policy',
      content: `Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our service. By using our service, you agree to the collection and use of information in accordance with our Privacy Policy.`,
    },
    {
      title: 'Prohibited Uses',
      content: `You may not use our service:

• For any unlawful purpose or to solicit others to perform unlawful acts
• To violate any international, federal, provincial, or local regulations or laws
• To infringe upon or violate our intellectual property rights or the intellectual property rights of others
• To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate
• To submit false or misleading information
• To upload viruses or any other type of malicious code`,
    },
    {
      title: 'Service Availability',
      content: `We strive to provide continuous service availability, but we do not guarantee that:

• The service will be available at all times
• The service will be error-free or uninterrupted
• Defects will be corrected immediately
• The service will meet your specific requirements

We reserve the right to modify or discontinue the service at any time without notice.`,
    },
    {
      title: 'Limitation of Liability',
      content: `In no event shall PunjabiPages, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the service.`,
    },
    {
      title: 'Termination',
      content: `We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.

If you wish to terminate your account, you may simply discontinue using the service.`,
    },
    {
      title: 'Governing Law',
      content: `These Terms shall be interpreted and governed by the laws of Ontario, Canada, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.`,
    },
    {
      title: 'Changes to Terms',
      content: `We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.

What constitutes a material change will be determined at our sole discretion. By continuing to access or use our service after any revisions become effective, you agree to be bound by the revised terms.`,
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
          Terms & Conditions
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Introduction */}
          <View
            style={[styles.section, {backgroundColor: theme.colors.surface}]}>
            <Text style={[styles.introTitle, {color: theme.colors.text}]}>
              Terms of Service
            </Text>
            <Text
              style={[styles.introText, {color: theme.colors.textSecondary}]}>
              Please read these Terms and Conditions carefully before using
              PunjabiPages. These terms govern your use of our service and
              constitute a legally binding agreement between you and
              PunjabiPages.
            </Text>
            <Text
              style={[styles.lastUpdated, {color: theme.colors.textSecondary}]}>
              Last updated: January 15, 2024
            </Text>
          </View>

          {/* Terms Sections */}
          {termsSections.map((section, index) => (
            <View
              key={index}
              style={[styles.section, {backgroundColor: theme.colors.surface}]}>
              <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
                {index + 1}. {section.title}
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
            <Icon name="gavel" size={32} color={theme.colors.primary} />
            <Text style={[styles.footerTitle, {color: theme.colors.text}]}>
              Questions About These Terms?
            </Text>
            <Text
              style={[styles.footerText, {color: theme.colors.textSecondary}]}>
              If you have any questions about these Terms and Conditions, please
              contact our legal team. We're here to help clarify any concerns
              you may have.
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
                Contact Legal Team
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

export default TermsConditionsScreen;
