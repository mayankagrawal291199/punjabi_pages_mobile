import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  Linking,
  Alert,
  Share,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {
  COLORS,
  SIZES,
  SHADOWS,
  ANIMATIONS,
  TYPESIZES,
} from '../constants/theme';

const {width, height} = Dimensions.get('window');

const BusinessDetailScreen = ({route, navigation}) => {
  const {theme} = useTheme();
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const business = route.params?.business || {
    id: '1',
    name: 'Sample Business',
    description: 'This is a sample business description.',
    category: 'Restaurant',
    subcategory: 'Fine Dining',
    image: 'https://via.placeholder.com/400x300',
    rating: 4.5,
    reviewCount: 123,
    phone: '+1 234 567 8900',
    email: 'info@business.com',
    website: 'https://business.com',
    address: '123 Main St',
    city: 'Sample City',
    country: 'Sample Country',
    postalCode: '12345',
    hours: {
      monday: '9:00 AM - 6:00 PM',
      tuesday: '9:00 AM - 6:00 PM',
      wednesday: '9:00 AM - 6:00 PM',
      thursday: '9:00 AM - 6:00 PM',
      friday: '9:00 AM - 6:00 PM',
      saturday: '10:00 AM - 4:00 PM',
      sunday: 'Closed',
    },
    price: '$$',
    features: ['WiFi', 'Parking', 'Wheelchair Accessible'],
    gallery: [
      'https://via.placeholder.com/400x300',
      'https://via.placeholder.com/400x300/ff0000',
      'https://via.placeholder.com/400x300/00ff00',
    ],
    services: ['Service 1', 'Service 2'],
    isVerified: false,
    isPremium: false,
    isFeatured: false,
    status: 'active',
    dateAdded: '2024-01-01',
    owner: {
      name: 'Sample Owner',
      phone: '+1 234 567 8900',
      email: 'owner@business.com',
    },
    socialMedia: {},
    reviewsList: [],
  };

  const handleCall = () => {
    Linking.openURL(`tel:${business.phone}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${business.email}`);
  };

  const handleWebsite = () => {
    if (business.website) {
      Linking.openURL(business.website);
    }
  };

  const handleDirections = () => {
    const fullAddress = `${business.address}, ${business.city}, ${business.country} ${business.postalCode}`;
    const url = `maps://app?daddr=${encodeURIComponent(fullAddress)}`;
    Linking.openURL(url).catch(() => {
      // Fallback to Google Maps web
      Linking.openURL(
        `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`,
      );
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${business.name} - ${business.description}`,
        url: business.website || '',
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    // Here you would typically save to favorites in your storage/API
  };

  const renderStars = rating => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Icon
          key={i}
          name={i <= rating ? 'star' : 'star-border'}
          size={16}
          color={theme.colors.warning}
        />,
      );
    }
    return stars;
  };

  const formatHours = () => {
    try {
      const today = new Date();
      const weekdays = [
        'sunday',
        'monday',
        'tuesday',
        'wednesday',
        'thursday',
        'friday',
        'saturday',
      ];
      const todayKey = weekdays[today.getDay()];
      const todayHours = business.hours[todayKey];
      return todayHours || 'Hours not available';
    } catch (error) {
      console.error('Error formatting hours:', error);
      return 'Hours not available';
    }
  };

  return (
    <View
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={
          theme.colors.background === '#121212'
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor="transparent"
        translucent
      />

      {/* Header */}
      <View style={[styles.header, {backgroundColor: theme.colors.surface}]}>
        <TouchableOpacity
          style={[
            styles.headerButton,
            {backgroundColor: theme.colors.background},
          ]}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>

        <Text
          style={[styles.headerTitle, {color: theme.colors.text}]}
          numberOfLines={1}>
          {business.name}
        </Text>

        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[
              styles.headerButton,
              {backgroundColor: theme.colors.background},
            ]}
            onPress={handleShare}>
            <Icon name="share" size={24} color={theme.colors.text} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.headerButton,
              {backgroundColor: theme.colors.background},
            ]}
            onPress={toggleFavorite}>
            <Icon
              name={isFavorite ? 'favorite' : 'favorite-border'}
              size={24}
              color={isFavorite ? theme.colors.error : theme.colors.text}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <Image
            source={{uri: business.gallery[selectedImageIndex]}}
            style={styles.mainImage}
            resizeMode="cover"
          />

          {/* Image Indicators */}
          <View style={styles.imageIndicators}>
            {business.gallery.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.indicator,
                  {
                    backgroundColor:
                      index === selectedImageIndex
                        ? theme.colors.primary
                        : theme.colors.textTertiary,
                  },
                ]}
                onPress={() => setSelectedImageIndex(index)}
              />
            ))}
          </View>
        </View>

        {/* Business Info */}
        <View
          style={[
            styles.infoContainer,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.titleSection}>
            <Text style={[styles.businessName, {color: theme.colors.text}]}>
              {business.name}
            </Text>
            <Text
              style={[styles.category, {color: theme.colors.textSecondary}]}>
              {business.category} • {business.subcategory} • {business.price}
            </Text>
          </View>

          {/* Rating */}
          <View style={styles.ratingSection}>
            <View style={styles.starsContainer}>
              {renderStars(business.rating)}
            </View>
            <Text
              style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
              {business.rating} ({business.reviewCount} reviews)
            </Text>
          </View>

          {/* Description */}
          <Text
            style={[styles.description, {color: theme.colors.textSecondary}]}>
            {business.description}
          </Text>

          {/* Features */}
          <View style={styles.featuresSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Features
            </Text>
            <View style={styles.featuresContainer}>
              {business.features.map((feature, index) => (
                // <LinearGradient
                //   colors={theme.colors.gradientPrimary}
                //   style={styles.featureTag}
                //   start={{x: 0, y: 0}}
                //   end={{x: 1, y: 1}}>
                  <View
                    key={index}
                    style={[
                      styles.featureTag,
                      {backgroundColor: theme.colors.primary},
                    ]}>
                    <Text
                      style={[styles.featureText, {color: theme.colors.text}]}>
                      {feature}
                    </Text>
                  </View>
                // </LinearGradient>
              ))}
            </View>
          </View>

          {/* Contact Info */}
          <View style={styles.contactSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Contact Information
            </Text>

            <TouchableOpacity style={styles.contactItem} onPress={handleCall}>
              <Icon name="phone" size={20} color={theme.colors.primaryblue} />
              <Text style={[styles.contactText, {color: theme.colors.text}]}>
                {business.phone}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactItem} onPress={handleEmail}>
              <Icon name="email" size={20} color={theme.colors.primaryblue} />
              <Text style={[styles.contactText, {color: theme.colors.text}]}>
                {business.email}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactItem}
              onPress={handleWebsite}>
              <Icon name="language" size={20} color={theme.colors.primaryblue} />
              <Text style={[styles.contactText, {color: theme.colors.text}]}>
                {business.website}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactItem}
              onPress={handleDirections}>
              <Icon name="location-on" size={20} color={theme.colors.primaryblue} />
              <Text style={[styles.contactText, {color: theme.colors.text}]}>
                {business.address}, {business.city}, {business.country}
              </Text>
            </TouchableOpacity>

            <View style={styles.contactItem}>
              <Icon name="access-time" size={20} color={theme.colors.primaryblue} />
              <Text style={[styles.contactText, {color: theme.colors.text}]}>
                {formatHours()}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View
        style={[styles.bottomActions, {backgroundColor: theme.colors.surface}]}>
             <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.primaryActionButton}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            // {backgroundColor: theme.colors.background},
          ]}
          onPress={handleCall}>
          <Icon name="phone" size={24} color={theme.colors.textInverse} />
          <Text
            style={[styles.actionButtonText, {color: theme.colors.textInverse}]}>
            Call
          </Text>
        </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.primaryActionButton}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              // {backgroundColor: theme.colors.background},
            ]}
            onPress={handleDirections}>
            <Icon name="directions" size={24} color={theme.colors.textInverse} />
            <Text
              style={[styles.actionButtonText, {color: theme.colors.textInverse}]}>
              Directions
            </Text>
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.primaryActionButton}>
          <TouchableOpacity
            style={styles.primaryActionButtonInner}
            onPress={handleWebsite}>
            <Icon name="language" size={24} color={theme.colors.textInverse} />
            <Text
              style={[
                styles.primaryActionButtonText,
                {color: theme.colors.textInverse},
              ]}>
              Visit Website
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.medium,
    paddingTop: StatusBar.currentHeight
      ? StatusBar.currentHeight + SIZES.small
      : TYPESIZES.extraLarge,
    paddingBottom: SIZES.medium,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  headerTitle: {
    flex: 1,
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    marginHorizontal: SIZES.medium,
  },
  headerActions: {
    flexDirection: 'row',
    gap: SIZES.small,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
  },
  mainImage: {
    width: width,
    height: height * 0.3,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: SIZES.medium,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SIZES.xs,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  infoContainer: {
    flex: 1,
    padding: SIZES.large,
    borderTopLeftRadius: SIZES.radiusLarge,
    borderTopRightRadius: SIZES.radiusLarge,
    marginTop: -SIZES.large,
  },
  titleSection: {
    marginBottom: SIZES.medium,
  },
  businessName: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    marginBottom: SIZES.xs,
  },
  category: {
    fontSize: SIZES.body1,
  },
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.large,
    gap: SIZES.small,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  ratingText: {
    fontSize: SIZES.body2,
  },
  description: {
    fontSize: SIZES.body1,
    lineHeight: 24,
    marginBottom: SIZES.large,
  },
  featuresSection: {
    marginBottom: SIZES.large,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    marginBottom: SIZES.medium,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.small,
  },
  featureTag: {
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.xs,
    borderRadius: SIZES.radiusSmall,
  },
  featureText: {
    fontSize: SIZES.body2,
    fontWeight: '500',
  },
  contactSection: {
    marginBottom: TYPESIZES.extraLarge,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.medium,
    gap: SIZES.medium,
  },
  contactText: {
    fontSize: SIZES.body1,
    flex: 1,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: SIZES.medium,
    gap: SIZES.small,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom:'10%'
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    borderRadius: SIZES.radiusMedium,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionButtonText: {
    fontSize: SIZES.body2,
    fontWeight: '500',
    marginTop: SIZES.xs,
  },
  primaryActionButton: {
    flex: 2,
    borderRadius: SIZES.radiusMedium,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  primaryActionButtonInner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
  },
  primaryActionButtonText: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    marginTop: SIZES.xs,
  },
});

export default BusinessDetailScreen;
