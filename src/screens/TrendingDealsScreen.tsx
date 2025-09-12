import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import TrendingDealsCard from '../components/TrendingDealsCard';
import {COLORS, TYPESIZES, SHADOWS} from '../constants/theme';

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  savings?: number;
  memberPrice?: boolean;
}

const TrendingDealsScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);

  // Sample trending deals data
  const trendingDeals: Product[] = [
    {
      id: '1',
      name: 'Apple - Watch Ultra 2 (GPS+Cellular) 49mm Titanium Case with Ocean Band',
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      price: 399.99,
      originalPrice: 449.95,
      rating: 4.9,
      reviewCount: 12851,
      savings: 50,
      memberPrice: true,
    },
    {
      id: '2',
      name: 'Samsung Galaxy S24 Ultra 512GB Titanium Black',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
      price: 899.99,
      originalPrice: 1199.99,
      rating: 4.8,
      reviewCount: 8567,
      savings: 300,
      memberPrice: true,
    },
    {
      id: '3',
      name: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop',
      price: 249.99,
      originalPrice: 399.99,
      rating: 4.7,
      reviewCount: 1234,
      savings: 150,
      memberPrice: true,
    },
    {
      id: '4',
      name: 'MacBook Pro 14-inch M3 Pro Chip 512GB SSD',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
      price: 1799.99,
      originalPrice: 1999.99,
      rating: 4.9,
      reviewCount: 567,
      savings: 200,
      memberPrice: true,
    },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const handleProductPress = (product: Product) => {
    console.log('Product pressed:', product.name);
    // Navigate to product detail screen
  };

  const handleAddToCart = (product: Product) => {
    console.log('Add to cart:', product.name);
    // Add to cart logic
  };

  const handleFavorite = (product: Product) => {
    console.log('Toggle favorite:', product.name);
    // Toggle favorite logic
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trending Deals</Text>
        <Text style={styles.headerSubtitle}>Don't miss out on these amazing offers!</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}>
        {trendingDeals.map((deal, index) => (
          <TrendingDealsCard
            key={deal.id}
            product={deal}
            onPress={() => handleProductPress(deal)}
            onAddToCart={() => handleAddToCart(deal)}
            onFavorite={() => handleFavorite(deal)}
          />
        ))}
        
        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: TYPESIZES.large,
    paddingVertical: TYPESIZES.medium,
    backgroundColor: COLORS.white,
    ...SHADOWS.light,
  },
  headerTitle: {
    fontSize: TYPESIZES.h2,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: TYPESIZES.xs,
  },
  headerSubtitle: {
    fontSize: TYPESIZES.body2,
    color: COLORS.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: TYPESIZES.medium,
  },
  bottomSpacing: {
    height: TYPESIZES.extraLarge,
  },
});

export default TrendingDealsScreen;


