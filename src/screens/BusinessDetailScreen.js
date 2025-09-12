import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions,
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
import Request from '../api/Request';

const {width, height} = Dimensions.get('window');

const BusinessDetailScreen = ({route, navigation}) => {
  const {theme} = useTheme();
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Get business data from route params and map API structure to expected format
  const apiBusiness = route.params?.business || {};

  // Debug: Log the API business data
  console.log('API Business Data:', JSON.stringify(apiBusiness, null, 2));

  // Map API business data to the expected format
  const business = {
    id: String(apiBusiness.id || apiBusiness._id || ''),
    name: String(
      apiBusiness.name || apiBusiness.businessName || 'Unknown Business',
    ),
    description: String(apiBusiness.description || 'No description available'),
    category: String(apiBusiness.category || 'Unknown'),
    subcategory: String(
      apiBusiness.subcategory || apiBusiness.subCategory || 'Unknown',
    ),
    image: String(
      apiBusiness.image ||
        apiBusiness.logoUrl ||
        'https://via.placeholder.com/400x300?text=No+Image',
    ),
    rating: 0, // API doesn't provide rating yet
    reviewCount: 0, // API doesn't provide review count yet
    phone: String(apiBusiness.phone || ''),
    email: String(apiBusiness.email || ''),
    website: String(apiBusiness.website || ''),
    address: String(
      apiBusiness.address?.street ||
        apiBusiness.address ||
        'Address not provided',
    ),
    city: String(
      apiBusiness.address?.suburb ||
        apiBusiness.city ||
        'Location not provided',
    ),
    state: String(apiBusiness.address?.state || ''),
    postcode: String(apiBusiness.address?.postcode || ''),
    country: 'Australia', // Default for this app
    postalCode: String(apiBusiness.address?.postcode || ''),
    hours: apiBusiness.hours || {},
    price: '$',
    features: Array.isArray(apiBusiness.features) ? apiBusiness.features : [],
    services: Array.isArray(apiBusiness.services) ? apiBusiness.services : [],
    gallery:
      Array.isArray(apiBusiness.gallery) && apiBusiness.gallery.length > 0
        ? apiBusiness.gallery
        : [
            apiBusiness.logoUrl ||
              'https://via.placeholder.com/400x300?text=No+Image',
          ],
    isVerified: Boolean(apiBusiness.status),
    isPremium: Boolean(apiBusiness.status),
    isFeatured: Boolean(apiBusiness.status),
    status: String(apiBusiness.status || 'inactive'),
    dateAdded: String(apiBusiness.createdAt || ''),
    contactPerson: String(apiBusiness.contactPerson || ''),
    establishedYear: apiBusiness.establishedYear || null,
    serviceAreas: Array.isArray(apiBusiness.serviceAreas)
      ? apiBusiness.serviceAreas
      : [],
    paymentMethods: Array.isArray(apiBusiness.paymentMethods)
      ? apiBusiness.paymentMethods
      : [],
    certifications: Array.isArray(apiBusiness.certifications)
      ? apiBusiness.certifications
      : [],
    promotions: String(apiBusiness.promotions || ''),
    socialLinks: apiBusiness.socialLinks || {},
    keywords: Array.isArray(apiBusiness.keywords) ? apiBusiness.keywords : [],
    introVideo: String(apiBusiness.introVideo || ''),
    owner: apiBusiness.owner || {},
    socialMedia: apiBusiness.socialLinks || {},
    reviewsList: [],
  };

  // Debug: Log the mapped business data
  console.log('Mapped Business Data:', {
    name: business.name,
    description: business.description,
    category: business.category,
    subcategory: business.subcategory,
    services: business.services,
    serviceAreas: business.serviceAreas,
    paymentMethods: business.paymentMethods,
    certifications: business.certifications,
    promotions: business.promotions,
    socialLinks: business.socialLinks,
  });

  // Check initial favorite status when component mounts
  useEffect(() => {
    const checkFavoriteStatus = async () => {
      try {
        // You might want to add an API endpoint to check if a business is favorited
        // For now, we'll assume it's not favorited initially
        // This could be enhanced with a GET request to check favorite status
        setIsFavorite(false);
      } catch (error) {
        console.error('Error checking favorite status:', error);
      }
    };

    checkFavoriteStatus();
  }, [business.id]);

  const handleCall = () => {
    if (business.phone) {
      Linking.openURL(`tel:${business.phone}`);
    } else {
      Alert.alert('No phone number available');
    }
  };

  const handleEmail = () => {
    if (business.email) {
      Linking.openURL(`mailto:${business.email}`);
    } else {
      Alert.alert('No email address available');
    }
  };

  const handleWebsite = () => {
    if (business.website) {
      Linking.openURL(business.website);
    } else {
      Alert.alert('No website available');
    }
  };

  const handleDirections = () => {
    const address = formatFullAddress();
    if (address) {
      Linking.openURL(
        `https://maps.google.com/?q=${encodeURIComponent(address)}`,
      );
    } else {
      Alert.alert('No address available');
    }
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

  const toggleFavorite = async () => {
    try {
      const isCurrentlyFavorited = isFavorite;
      console.log(
        `${isCurrentlyFavorited ? 'Removing from' : 'Adding to'} favorites:`,
        business.id,
      );

      let response;
      if (isCurrentlyFavorited) {
        // Remove from favorites using PUT
        response = await Request.put(`favorites/remove/${business.id}`);
      } else {
        // Add to favorites using PUT
        response = await Request.put(`favorites/add/${business.id}`);
      }

      console.log('Favorite response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to update favorites. Please try again.',
        );
        return;
      }

      if (response && response.message) {
        setIsFavorite(!isCurrentlyFavorited);
        Alert.alert(
          'Success',
          isCurrentlyFavorited
            ? 'Removed from favorites!'
            : 'Added to favorites!',
        );
      }
    } catch (error) {
      console.error('Error updating favorites:', error);
      Alert.alert('Error', 'Failed to update favorites. Please try again.');
    }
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
      if (!business.hours || Object.keys(business.hours).length === 0) {
        return 'Hours not available';
      }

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

      if (todayHours && todayHours.open && todayHours.close) {
        return `${todayHours.open} - ${todayHours.close}`;
      } else if (business.hours.is24x7) {
        return 'Open 24/7';
      } else {
        return 'Hours not available';
      }
    } catch (error) {
      console.error('Error formatting hours:', error);
      return 'Hours not available';
    }
  };

  const formatFullAddress = () => {
    const parts = [
      business.address,
      business.city,
      business.state,
      business.postcode,
    ].filter(Boolean);
    return parts.join(', ');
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
        </View>
      </View>
      {/* <TouchableOpacity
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
          </TouchableOpacity> */}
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
          {business.gallery.length > 1 && (
            <View style={styles.imageIndicatorsContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.imageIndicators}
                style={styles.imageIndicatorsScrollView}
                bounces={false}
                decelerationRate="fast"
                scrollEventThrottle={16}>
                {business.gallery.map((_, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.indicator,
                      {
                        backgroundColor:
                          index === selectedImageIndex
                            ? theme.colors.primary || '#FF6B35'
                            : theme.colors.textTertiary ||
                              'rgba(255, 255, 255, 0.5)',
                      },
                    ]}
                    onPress={() => setSelectedImageIndex(index)}
                  />
                ))}
              </ScrollView>
            </View>
          )}

          {/* Business Status Badges */}
          <View style={styles.businessBadges}>
            {business.isPremium && (
              <View
                style={[styles.badge, {backgroundColor: theme.colors.warning}]}>
                <Icon name="star" size={12} color="#FFFFFF" />
                <Text style={styles.badgeText}>Premium</Text>
              </View>
            )}
            {business.isVerified && (
              <View
                style={[styles.badge, {backgroundColor: theme.colors.success}]}>
                <Icon name="verified" size={12} color="#FFFFFF" />
                <Text style={styles.badgeText}>Verified</Text>
              </View>
            )}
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
              {business.category} • {business.subcategory}
            </Text>
            {business.establishedYear && (
              <Text
                style={[
                  styles.establishedYear,
                  {color: theme.colors.textSecondary},
                ]}>
                Established {business.establishedYear}
              </Text>
            )}
          </View>

          {/* Rating - Hidden for now since API doesn't provide ratings */}
          {/* <View style={styles.ratingSection}>
            <View style={styles.starsContainer}>
              {renderStars(business.rating)}
            </View>
            <Text
              style={[styles.ratingText, {color: theme.colors.textSecondary}]}>
              {business.rating} ({business.reviewCount} reviews)
            </Text>
          </View> */}

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              About
            </Text>
            <Text
              style={[styles.description, {color: theme.colors.textSecondary}]}>
              {business.description !== 'No description available'
                ? business.description
                : `Welcome to ${business.name}! We are a ${business.category} business specializing in ${business.subcategory}. Contact us for more information about our services.`}
            </Text>
          </View>

          {/* Services */}
          <View style={styles.featuresSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Services
            </Text>
            {business.services.length > 0 ? (
              <View style={styles.featuresContainer}>
                {business.services.map((service, index) => (
                  <View
                    key={index}
                    style={[
                      styles.featureTag,
                      {backgroundColor: theme.colors.primary},
                    ]}>
                    <Text style={[styles.featureText, {color: '#FFFFFF'}]}>
                      {service}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text
                style={[
                  styles.noDataText,
                  {color: theme.colors.textSecondary},
                ]}>
                No services listed yet
              </Text>
            )}
          </View>

          {/* Service Areas */}
          <View style={styles.featuresSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Service Areas
            </Text>
            {business.serviceAreas.length > 0 ? (
              <View style={styles.featuresContainer}>
                {business.serviceAreas.map((area, index) => (
                  <View
                    key={index}
                    style={[
                      styles.featureTag,
                      {backgroundColor: theme.colors.secondary},
                    ]}>
                    <Text style={[styles.featureText, {color: '#FFFFFF'}]}>
                      {area}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text
                style={[
                  styles.noDataText,
                  {color: theme.colors.textSecondary},
                ]}>
                Service areas not specified
              </Text>
            )}
          </View>

          {/* Payment Methods */}
          <View style={styles.featuresSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Payment Methods
            </Text>
            {business.paymentMethods.length > 0 ? (
              <View style={styles.featuresContainer}>
                {business.paymentMethods.map((method, index) => (
                  <View
                    key={index}
                    style={[
                      styles.featureTag,
                      {backgroundColor: theme.colors.success},
                    ]}>
                    <Text style={[styles.featureText, {color: '#FFFFFF'}]}>
                      {method}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text
                style={[
                  styles.noDataText,
                  {color: theme.colors.textSecondary},
                ]}>
                Payment methods not specified
              </Text>
            )}
          </View>

          {/* Certifications */}
          <View style={styles.featuresSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Certifications
            </Text>
            {business.certifications.length > 0 ? (
              <View style={styles.featuresContainer}>
                {business.certifications.map((cert, index) => (
                  <View
                    key={index}
                    style={[
                      styles.featureTag,
                      {backgroundColor: theme.colors.warning},
                    ]}>
                    <Text style={[styles.featureText, {color: '#FFFFFF'}]}>
                      {cert}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text
                style={[
                  styles.noDataText,
                  {color: theme.colors.textSecondary},
                ]}>
                No certifications listed
              </Text>
            )}
          </View>

          {/* Promotions */}
          <View style={styles.promotionsSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Special Offers
            </Text>
            {business.promotions && business.promotions.trim() !== '' ? (
              <View
                style={[
                  styles.promotionCard,
                  {backgroundColor: theme.colors.primary},
                ]}>
                <Icon name="local-offer" size={20} color="#FFFFFF" />
                <Text style={[styles.promotionText, {color: '#FFFFFF'}]}>
                  {business.promotions}
                </Text>
              </View>
            ) : (
              <Text
                style={[
                  styles.noDataText,
                  {color: theme.colors.textSecondary},
                ]}>
                No special offers available at the moment
              </Text>
            )}
          </View>

          {/* Contact Info */}
          <View style={styles.contactSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Contact Information
            </Text>

            {business.contactPerson && (
              <View style={styles.contactItem}>
                <Icon name="person" size={20} color={theme.colors.primary} />
                <Text style={[styles.contactText, {color: theme.colors.text}]}>
                  Contact: {business.contactPerson}
                </Text>
              </View>
            )}

            {business.phone && (
              <TouchableOpacity style={styles.contactItem} onPress={handleCall}>
                <Icon name="phone" size={20} color={theme.colors.primary} />
                <Text style={[styles.contactText, {color: theme.colors.text}]}>
                  {business.phone}
                </Text>
              </TouchableOpacity>
            )}

            {business.email && (
              <TouchableOpacity
                style={styles.contactItem}
                onPress={handleEmail}>
                <Icon name="email" size={20} color={theme.colors.primary} />
                <Text style={[styles.contactText, {color: theme.colors.text}]}>
                  {business.email}
                </Text>
              </TouchableOpacity>
            )}

            {business.website && business.website.trim() !== '' && (
              <TouchableOpacity
                style={styles.contactItem}
                onPress={handleWebsite}>
                <Icon name="language" size={20} color={theme.colors.primary} />
                <Text style={[styles.contactText, {color: theme.colors.text}]}>
                  {business.website}
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.contactItem}
              onPress={handleDirections}>
              <Icon name="location-on" size={20} color={theme.colors.primary} />
              <Text style={[styles.contactText, {color: theme.colors.text}]}>
                {formatFullAddress()}
              </Text>
            </TouchableOpacity>

            <View style={styles.contactItem}>
              <Icon name="access-time" size={20} color={theme.colors.primary} />
              <Text style={[styles.contactText, {color: theme.colors.text}]}>
                {formatHours()}
              </Text>
            </View>
          </View>

          {/* Social Links */}
          <View style={styles.socialSection}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Social Media
            </Text>
            {business.socialLinks &&
            Object.keys(business.socialLinks).length > 0 ? (
              <View style={styles.socialLinksContainer}>
                {business.socialLinks.facebook && (
                  <TouchableOpacity style={styles.socialLink}>
                    <Icon name="facebook" size={24} color="#1877F2" />
                  </TouchableOpacity>
                )}
                {business.socialLinks.instagram && (
                  <TouchableOpacity style={styles.socialLink}>
                    <Icon name="camera" size={24} color="#E4405F" />
                  </TouchableOpacity>
                )}
                {business.socialLinks.linkedin && (
                  <TouchableOpacity style={styles.socialLink}>
                    <Icon name="business" size={24} color="#0A66C2" />
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              <Text
                style={[
                  styles.noDataText,
                  {color: theme.colors.textSecondary},
                ]}>
                No social media links available
              </Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View
        style={[styles.bottomActions, {backgroundColor: theme.colors.surface}]}>
        <LinearGradient
          colors={['#FF6B35', '#FF8A5C']}
          style={styles.primaryActionButton}>
          <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
            <Icon name="phone" size={24} color="#FFFFFF" />
            <Text style={[styles.actionButtonText, {color: '#FFFFFF'}]}>
              Call
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        <LinearGradient
          colors={['#FF6B35', '#FF8A5C']}
          style={styles.primaryActionButton}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleDirections}>
            <Icon
              name="directions"
              size={24}
              color={theme.colors.textInverse}
            />
            <Text style={[styles.actionButtonText, {color: theme.colors.text}]}>
              Directions
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* {business.website && business.website.trim() !== '' && (
          <LinearGradient
            colors={['#FF6B35', '#FF8A5C']}
            style={styles.primaryActionButton}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleWebsite}>
              <Icon name="language" size={24} color="#FFFFFF" />
              <Text style={[styles.actionButtonText, {color: '#FFFFFF'}]}>
                Website
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        )} */}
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
  imageIndicatorsContainer: {
    position: 'absolute',
    bottom: SIZES.medium,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  imageIndicatorsScrollView: {
    width: width,
    height: 20,
  },
  imageIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.medium,
    minWidth: width,
  },
  indicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  businessBadges: {
    position: 'absolute',
    top: SIZES.medium,
    left: SIZES.medium,
    flexDirection: 'column',
    gap: SIZES.xs,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.xs,
    paddingVertical: SIZES.xs,
    borderRadius: SIZES.radiusSmall,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: SIZES.body3,
    fontWeight: 'bold',
    marginLeft: SIZES.xs,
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
  establishedYear: {
    fontSize: SIZES.body2,
    marginTop: SIZES.xs,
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
  descriptionSection: {
    marginBottom: SIZES.large,
  },
  description: {
    fontSize: SIZES.body1,
    lineHeight: 24,
    marginBottom: SIZES.large,
  },
  noDataText: {
    fontSize: SIZES.body2,
    fontStyle: 'italic',
    marginTop: SIZES.small,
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
  promotionsSection: {
    marginBottom: TYPESIZES.extraLarge,
  },
  promotionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.medium,
    borderRadius: SIZES.radiusMedium,
    gap: SIZES.small,
  },
  promotionText: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    width: 300,
  },
  socialSection: {
    marginTop: TYPESIZES.extraLarge,
    marginBottom: SIZES.large,
  },
  socialLinksContainer: {
    flexDirection: 'row',
    gap: SIZES.medium,
    marginTop: SIZES.small,
  },
  socialLink: {
    padding: SIZES.small,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: SIZES.radiusSmall,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    minHeight: 44,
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
    marginBottom: 20,
  },
  actionButton: {
    // flex: 1,
    // height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    flexDirection: 'row',
    borderRadius: SIZES.radiusMedium,
    // elevation: 2,
    // shadowColor: '#000',
    // shadowOffset: {width: 0, height: 1},
    // shadowOpacity: 0.1,
    // shadowRadius: 2,
  },
  actionButtonText: {
    fontSize: SIZES.body2,
    fontWeight: '500',
    // marginTop: SIZES.xs,
  },
  primaryActionButton: {
    flex: 1,
    borderRadius: SIZES.radiusMedium,
    // elevation: 4,
    // shadowColor: '#000',
    // shadowOffset: {width: 0, height: 2},
    // shadowOpacity: 0.2,
    // shadowRadius: 4,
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
