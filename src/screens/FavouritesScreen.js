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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';

const mockFavorites = [
  {
    id: '1',
    name: 'Golden Temple Restaurant',
    category: 'Punjabi Cuisine',
    location: 'Southall, London',
    rating: 5,
    isVerified: true,
  },
  {
    id: '2',
    name: 'Singh Brothers Textiles',
    category: 'Traditional Clothing',
    location: 'Birmingham, UK',
    rating: 5,
    isVerified: true,
  },
  {
    id: '3',
    name: 'Gurdwara Community Center',
    category: 'Religious Services',
    location: 'Manchester, UK',
    rating: 5,
    isVerified: false,
  },
];

const FavoriteItem = ({business, index, onRemove}) => {
  const {theme} = useTheme();
  const slideAnim = useRef(new Animated.Value(100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0,
        delay: index * 150,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleRemove = () => {
    Alert.alert(
      'Remove Favorite',
      `Remove ${business.name} from your favorites?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Remove', style: 'destructive', onPress: onRemove},
      ],
    );
  };

  return (
    <Animated.View
      style={[
        styles.favoriteItem,
        {
          backgroundColor: theme.colors.surface,
          transform: [{translateX: slideAnim}],
          opacity: fadeAnim,
        },
      ]}>
      <TouchableOpacity activeOpacity={0.9}>
        <View style={styles.businessInfo}>
          <View style={styles.businessHeader}>
            <Text style={[styles.businessName, {color: theme.colors.text}]}>
              {business.name}
            </Text>
            <TouchableOpacity
              onPress={handleRemove}
              style={styles.removeButton}>
              <Icon name="favorite" size={24} color={theme.colors.error} />
            </TouchableOpacity>
          </View>

          <Text
            style={[styles.businessCategory, {color: theme.colors.primary}]}>
            {business.category}
          </Text>

          <View style={styles.locationContainer}>
            <Icon
              name="location-on"
              size={16}
              color={theme.colors.textSecondary}
            />
            <Text
              style={[
                styles.locationText,
                {color: theme.colors.textSecondary},
              ]}>
              {business.location}
            </Text>
          </View>

          <View style={styles.businessFooter}>
            <View style={styles.ratingContainer}>
              {[...Array(5)].map((_, starIndex) => (
                <Icon
                  key={starIndex}
                  name="star"
                  size={16}
                  color={
                    starIndex < business.rating
                      ? theme.colors.accent
                      : theme.colors.border
                  }
                />
              ))}
            </View>

            {business.isVerified && (
              <View
                style={[
                  styles.verifiedBadge,
                  {backgroundColor: `${theme.colors.secondary}20`},
                ]}>
                <Icon
                  name="verified"
                  size={14}
                  color={theme.colors.secondary}
                />
                <Text
                  style={[
                    styles.verifiedText,
                    {color: theme.colors.secondary},
                  ]}>
                  Verified
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const EmptyState = () => {
  const {theme} = useTheme();
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const translateY = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  return (
    <View style={styles.emptyState}>
      <Animated.View style={{transform: [{translateY}]}}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.emptyIcon}>
          <Icon
            name="favorite-border"
            size={48}
            color={theme.colors.textInverse}
          />
        </LinearGradient>
      </Animated.View>

      <Text style={[styles.emptyTitle, {color: theme.colors.text}]}>
        No Favorites Yet
      </Text>
      <Text style={[styles.emptySubtitle, {color: theme.colors.textSecondary}]}>
        Start exploring and add businesses to your favorites to see them here
      </Text>

      <TouchableOpacity>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.exploreButton}>
          <Text
            style={[
              styles.exploreButtonText,
              {color: theme.colors.textInverse},
            ]}>
            Explore Businesses
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const FavouritesScreen = () => {
  const {theme, isDarkMode} = useTheme();
  const [favorites, setFavorites] = useState(mockFavorites);
  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleRemoveFavorite = businessId => {
    setFavorites(prev => prev.filter(fav => fav.id !== businessId));
  };

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      {/* Header */}
      <Animated.View style={{opacity: headerAnim}}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.header}>
          <View style={styles.headerContent}>
            <Text
              style={[styles.headerTitle, {color: theme.colors.textInverse}]}>
              My Favorites
            </Text>
            <Text
              style={[
                styles.headerSubtitle,
                {color: theme.colors.textInverse},
              ]}>
              {favorites.length} saved businesses
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Content */}
      {favorites.length === 0 ? (
        <EmptyState />
      ) : (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.favoritesContainer}>
            {favorites.map((business, index) => (
              <FavoriteItem
                key={business.id}
                business={business}
                index={index}
                onRemove={() => handleRemoveFavorite(business.id)}
              />
            ))}
          </View>
          <View style={styles.bottomPadding} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  favoritesContainer: {
    paddingBottom: 20,
  },
  favoriteItem: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  businessInfo: {
    flex: 1,
  },
  businessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },
  removeButton: {
    padding: 4,
  },
  businessCategory: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationText: {
    marginLeft: 6,
    fontSize: 14,
  },
  businessFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  exploreButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 100,
  },
});

export default FavouritesScreen;
