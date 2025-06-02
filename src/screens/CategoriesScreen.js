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

const categories = [
  {
    id: '1',
    name: 'Automotive',
    icon: 'directions-car',
    color: '#FF6B6B',
    description: 'Car services, repairs, and dealerships',
  },
  {
    id: '2',
    name: 'Beauty',
    icon: 'face',
    color: '#4ECDC4',
    description: 'Salons, spas, and beauty services',
  },
  {
    id: '3',
    name: 'Charity',
    icon: 'volunteer-activism',
    color: '#45B7D1',
    description: 'Non-profit organizations and charities',
  },
  {
    id: '4',
    name: 'Clothing',
    icon: 'checkroom',
    color: '#96CEB4',
    description: 'Fashion stores and clothing retailers',
  },
  {
    id: '5',
    name: 'Education',
    icon: 'school',
    color: '#FFEAA7',
    description: 'Schools, tutoring, and educational services',
  },
  {
    id: '6',
    name: 'Events / Weddings',
    icon: 'event',
    color: '#DDA0DD',
    description: 'Event planning and wedding services',
  },
  {
    id: '7',
    name: 'Finance / Business',
    icon: 'business',
    color: '#98D8C8',
    description: 'Financial services and business consulting',
  },
  {
    id: '8',
    name: 'Fishing',
    icon: 'phishing',
    color: '#F7DC6F',
    description: 'Fishing guides and equipment',
  },
  {
    id: '9',
    name: 'Fitness',
    icon: 'fitness-center',
    color: '#BB8FCE',
    description: 'Gyms, trainers, and fitness centers',
  },
  {
    id: '10',
    name: 'Food',
    icon: 'restaurant',
    color: '#F8C471',
    description: 'Restaurants, cafes, and food services',
  },
  {
    id: '11',
    name: 'Gifts',
    icon: 'card-giftcard',
    color: '#85C1E9',
    description: 'Gift shops and specialty items',
  },
  {
    id: '12',
    name: 'Health',
    icon: 'local-hospital',
    color: '#F1948A',
    description: 'Healthcare providers and medical services',
  },
  {
    id: '13',
    name: 'Home',
    icon: 'home',
    color: '#82E0AA',
    description: 'Home improvement and real estate',
  },
  {
    id: '14',
    name: 'I.T and Computers',
    icon: 'computer',
    color: '#AED6F1',
    description: 'Technology services and computer repair',
  },
  {
    id: '15',
    name: 'Kids',
    icon: 'child-care',
    color: '#F9E79F',
    description: 'Childcare and kids activities',
  },
  {
    id: '16',
    name: 'Legal',
    icon: 'gavel',
    color: '#D7BDE2',
    description: 'Legal services and law firms',
  },
  {
    id: '17',
    name: 'Leisure',
    icon: 'sports-esports',
    color: '#A9DFBF',
    description: 'Entertainment and recreational activities',
  },
  {
    id: '18',
    name: 'Music',
    icon: 'music-note',
    color: '#F8D7DA',
    description: 'Music lessons and entertainment',
  },
  {
    id: '19',
    name: 'Pets',
    icon: 'pets',
    color: '#D5DBDB',
    description: 'Pet services and veterinary care',
  },
  {
    id: '20',
    name: 'Photography',
    icon: 'camera-alt',
    color: '#FADBD8',
    description: 'Photography and videography services',
  },
];

const CategoryItem = ({category, index, onPress}) => {
  const {theme} = useTheme();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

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
          colors={[category.color, `${category.color}CC`]}
          style={styles.categoryIcon}>
          <Icon
            name={category.icon}
            size={28}
            color={theme.colors.textInverse}
          />
        </LinearGradient>
        <Text style={[styles.categoryName, {color: theme.colors.text}]}>
          {category.name}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const CategoriesScreen = ({navigation}) => {
  const {theme, isDarkMode} = useTheme();
  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCategoryPress = category => {
    navigation.navigate('CategoryDetail', {category});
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
              Categories
            </Text>
            <TouchableOpacity style={styles.searchButton}>
              <Icon name="search" size={24} color={theme.colors.textInverse} />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Categories Grid */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.categoriesGrid}>
          {categories.map((category, index) => (
            <CategoryItem
              key={category.id}
              category={category}
              index={index}
              onPress={() => handleCategoryPress(category)}
            />
          ))}
        </View>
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
  categoryName: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default CategoriesScreen;
