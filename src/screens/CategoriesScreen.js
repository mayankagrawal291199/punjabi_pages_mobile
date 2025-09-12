import React, {useRef, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Alert,
  Easing,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import Request from '../api/Request';

// Categories will be loaded from API
const categoryColors = [
  '#FF6B6B',
  '#4ECDC4',
  '#45B7D1',
  '#96CEB4',
  '#FFEAA7',
  '#DDA0DD',
  '#98D8C8',
  '#F7DC6F',
  '#BB8FCE',
  '#F8C471',
  '#85C1E9',
  '#F1948A',
  '#82E0AA',
  '#AED6F1',
  '#F9E79F',
  '#D7BDE2',
  '#A9DFBF',
  '#F8D7DA',
  '#D5DBDB',
  '#FADBD8',
];

const categoryIcons = [
  'restaurant',
  'home',
  'local-hospital',
  'shopping-cart',
  'school',
  'account-balance',
  'celebration',
  'directions-car',
  'business-center',
  'home',
];

const CategoryItem = ({category, index, onPress}) => {
  const {theme} = useTheme();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Get color and icon for the category
  const colorIndex = index % categoryColors.length;
  const iconIndex = index % categoryIcons.length;
  const categoryColor = categoryColors[colorIndex];
  const categoryIcon = categoryIcons[iconIndex];

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        delay: index * 50,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.categoryItem,
        {
          transform: [{scale: scaleAnim}],
          opacity: fadeAnim,
        },
      ]}>
      <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
        <LinearGradient
          colors={[categoryColor, `${categoryColor}CC`]}
          style={styles.categoryIcon}>
          <Icon
            name={categoryIcon}
            size={28}
            color={theme.colors.textInverse}
          />
        </LinearGradient>
        <View style={styles.categoryInfo}>
          <Text style={[styles.categoryName, {color: theme.colors.text}]}>
            {category.category}
          </Text>
          {/* <Text
            style={[
              styles.categoryDescription,
              {color: theme.colors.textSecondary},
            ]}>
            {category.subcategories.length} subcategories
          </Text> */}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const CategoriesScreen = ({navigation}) => {
  const {theme} = useTheme();
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const searchAnim = useRef(new Animated.Value(0)).current;

  // Fetch categories from API
  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      const response = await Request.get('businesses/categories');
      console.log('Categories response:', response);

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to load categories. Please try again.',
        );
        return;
      }

      if (
        response &&
        response.success &&
        response.data &&
        response.data.categories
      ) {
        setCategories(response.data.categories);
        setFilteredCategories(response.data.categories);
      } else {
        console.error('Invalid categories response:', response);
        Alert.alert('Error', 'Failed to load categories. Please try again.');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      Alert.alert('Error', 'Failed to load categories. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Filter categories based on search query
  const filterCategories = query => {
    if (!query.trim()) {
      setFilteredCategories(categories);
      return;
    }

    const filtered = categories.filter(category => {
      const categoryName = category.category.toLowerCase();
      const subcategories = category.subcategories.join(' ').toLowerCase();
      const searchTerm = query.toLowerCase();

      return (
        categoryName.includes(searchTerm) || subcategories.includes(searchTerm)
      );
    });

    setFilteredCategories(filtered);
  };

  // Handle search input change
  const handleSearchChange = text => {
    setSearchQuery(text);
    filterCategories(text);
  };

  // Toggle search visibility
  const toggleSearch = () => {
    if (isSearchVisible) {
      // Hide search
      Animated.timing(searchAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setIsSearchVisible(false);
        setSearchQuery('');
        setFilteredCategories(categories);
      });
    } else {
      // Show search
      setIsSearchVisible(true);
      Animated.timing(searchAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setFilteredCategories(categories);
  };

  useEffect(() => {
    const entranceAnimation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]);

    entranceAnimation.start();

    // Fetch categories when component mounts
    fetchCategories();
  }, []);

  const handleCategoryPress = category => {
    navigation.navigate('CategoryDetail', {
      category: category.category,
      subcategories: category.subcategories,
    });
  };

  const renderCategoryGrid = () => {
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, {color: theme.colors.text}]}>
            Loading categories...
          </Text>
        </View>
      );
    }

    if (filteredCategories.length === 0 && searchQuery.trim()) {
      return (
        <View style={styles.noResultsContainer}>
          <Icon
            name="search-off"
            size={64}
            color={theme.colors.textSecondary}
          />
          <Text style={[styles.noResultsText, {color: theme.colors.text}]}>
            No categories found for "{searchQuery}"
          </Text>
          <Text
            style={[
              styles.noResultsSubtext,
              {color: theme.colors.textSecondary},
            ]}>
            Try searching with different keywords
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.categoriesGrid}>
        {filteredCategories.map((category, index) => (
          <CategoryItem
            key={category.category}
            category={category}
            index={index}
            onPress={() => handleCategoryPress(category)}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle={theme.isDarkMode ? 'light-content' : 'dark-content'}
      />

      {/* Header */}
      <Animated.View style={{opacity: fadeAnim}}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.header}>
          <View style={styles.headerContent}>
            <Text
              style={[styles.headerTitle, {color: theme.colors.textInverse}]}>
              Categories
            </Text>
            <TouchableOpacity
              style={styles.searchButton}
              onPress={toggleSearch}>
              <Icon
                name={isSearchVisible ? 'close' : 'search'}
                size={24}
                color={theme.colors.textInverse}
              />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <Animated.View
            style={[
              styles.searchContainer,
              {
                opacity: searchAnim,
                transform: [
                  {
                    translateY: searchAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-20, 0],
                    }),
                  },
                ],
                display: isSearchVisible ? 'flex' : 'none',
              },
            ]}>
            <View style={styles.searchInputContainer}>
              <Icon
                name="search"
                size={20}
                color={theme.colors.textSecondary}
                style={styles.searchIcon}
              />
              <TextInput
                style={[styles.searchInput, {color: theme.colors.text}]}
                placeholder="Search categories..."
                placeholderTextColor={theme.colors.textSecondary}
                value={searchQuery}
                onChangeText={handleSearchChange}
                autoFocus={isSearchVisible}
                returnKeyType="search"
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity
                  onPress={clearSearch}
                  style={styles.clearButton}>
                  <Icon
                    name="close"
                    size={18}
                    color={theme.colors.textSecondary}
                  />
                </TouchableOpacity>
              )}
            </View>
            {searchQuery.length > 0 && (
              <Text
                style={[
                  styles.searchResultsText,
                  {color: theme.colors.textInverse},
                ]}>
                {filteredCategories.length} result
                {filteredCategories.length !== 1 ? 's' : ''}
              </Text>
            )}
          </Animated.View>
        </LinearGradient>
      </Animated.View>

      {/* Categories Grid */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderCategoryGrid()}
      </ScrollView>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 100,
  },
  categoryItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 30,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  categoryInfo: {
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 16,
  },
  categoryDescription: {
    fontSize: 10,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 14,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchContainer: {
    marginTop: 10,
    paddingHorizontal: 20,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  clearButton: {
    padding: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchResultsText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 5,
    opacity: 0.9,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
  noResultsSubtext: {
    fontSize: 14,
    marginTop: 5,
    textAlign: 'center',
  },
});

export default CategoriesScreen;
