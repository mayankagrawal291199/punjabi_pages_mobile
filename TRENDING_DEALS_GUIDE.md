# Trending Deals Component - Blue Color Design

This document explains how to use the trending deals components with a blue color scheme design inspired by modern e-commerce platforms.

## Components Created

### 1. TrendingDealsCard.tsx

A reusable card component that displays product information with a blue gradient background and trending banner.

### 2. TrendingDealsScreen.tsx

A full screen component that showcases multiple trending deals in a scrollable list.

### 3. TrendingDealsDemo.tsx

A demo component showing how to use the TrendingDealsCard component.

## Design Features

### Blue Color Scheme

- **Primary Blue**: `#1E3A8A` (Dark blue)
- **Secondary Blue**: `#3B82F6` (Medium blue)
- **Light Blue**: `#60A5FA` (Light blue accent)
- **Banner Blue**: `#1E40AF` to `#1D4ED8` (Gradient)

### Visual Elements

- **Gradient Background**: Blue gradient from dark to light
- **Trending Banner**: Diagonal cut banner with "#1 Trending Deal" text
- **White Card**: Clean white background for product details
- **Golden Button**: `#FFD700` add to cart button
- **Shadows**: Subtle shadows for depth and elevation

## Usage

### Basic Usage

```tsx
import TrendingDealsCard from '../components/TrendingDealsCard';

const product = {
  id: '1',
  name: 'Apple Watch Ultra 2',
  image: 'https://example.com/image.jpg',
  price: 399.99,
  originalPrice: 449.95,
  rating: 4.9,
  reviewCount: 12851,
  savings: 50,
  memberPrice: true,
};

<TrendingDealsCard
  product={product}
  onPress={() => console.log('Product pressed')}
  onAddToCart={() => console.log('Add to cart')}
  onFavorite={() => console.log('Toggle favorite')}
/>;
```

### Product Interface

```tsx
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
```

### Props

| Prop          | Type         | Required | Description                              |
| ------------- | ------------ | -------- | ---------------------------------------- |
| `product`     | `Product`    | Yes      | Product information object               |
| `onPress`     | `() => void` | No       | Callback when card is pressed            |
| `onAddToCart` | `() => void` | No       | Callback when add to cart is pressed     |
| `onFavorite`  | `() => void` | No       | Callback when favorite button is pressed |

## Styling Details

### Gradient Background

```tsx
<LinearGradient
  colors={['#1E3A8A', '#3B82F6', '#60A5FA']}
  start={{x: 0, y: 0}}
  end={{x: 1, y: 1}}
  style={styles.gradientBackground}
>
```

### Trending Banner with Diagonal Cut

```tsx
<LinearGradient
  colors={['#1E40AF', '#1D4ED8']}
  start={{x: 0, y: 0}}
  end={{x: 1, y: 0}}
  style={styles.bannerGradient}>
  <Text style={styles.trendingText}>#1 Trending Deal</Text>
  <View style={styles.diagonalCut} />
</LinearGradient>
```

### Diagonal Cut Effect

The diagonal cut is achieved using CSS border tricks:

```tsx
diagonalCut: {
  position: 'absolute',
  right: -15,
  top: 0,
  width: 0,
  height: 0,
  borderLeftWidth: 15,
  borderLeftColor: '#1D4ED8',
  borderTopWidth: 20,
  borderTopColor: 'transparent',
  borderBottomWidth: 20,
  borderBottomColor: 'transparent',
}
```

## Customization

### Changing Colors

To modify the blue color scheme, update the gradient colors in the component:

```tsx
// For different blue shades
colors={['#1E40AF', '#2563EB', '#3B82F6']}

// For other color schemes (e.g., green)
colors={['#065F46', '#059669', '#10B981']}
```

### Modifying Banner Text

Change the trending banner text by updating the `trendingText` style or the text content:

```tsx
<Text style={styles.trendingText}>#1 Best Seller</Text>
```

### Adjusting Card Size

Modify the card width by changing the container width:

```tsx
container: {
  width: width * 0.95, // Increase from 0.9 to 0.95
  alignSelf: 'center',
  marginVertical: TYPESIZES.medium,
}
```

## Integration with Navigation

### Adding to Navigation Stack

```tsx
// In your navigation file
import TrendingDealsScreen from '../screens/TrendingDealsScreen';

<Stack.Screen
  name="TrendingDeals"
  component={TrendingDealsScreen}
  options={{title: 'Trending Deals'}}
/>;
```

### Using in Tab Navigation

```tsx
<Tab.Screen
  name="Deals"
  component={TrendingDealsScreen}
  options={{
    tabBarIcon: ({color, size}) => (
      <Icon name="local-offer" size={size} color={color} />
    ),
  }}
/>
```

## Dependencies Required

Make sure you have these dependencies installed:

```json
{
  "react-native-linear-gradient": "^2.8.3",
  "react-native-vector-icons": "^10.2.0"
}
```

## Performance Considerations

- **Image Loading**: Consider using a fast image loading library like `react-native-fast-image`
- **List Performance**: For large lists, consider using `FlatList` instead of `ScrollView`
- **Memory**: The gradient backgrounds are lightweight and shouldn't cause memory issues

## Accessibility

The component includes basic accessibility features:

- TouchableOpacity with proper activeOpacity
- Text with appropriate font sizes
- Color contrast meets accessibility standards
- Touch targets are appropriately sized

## Future Enhancements

Potential improvements:

- Add animation effects for card interactions
- Implement skeleton loading states
- Add more product information fields
- Create variants for different deal types
- Add swipe gestures for actions
- Implement pull-to-refresh functionality

## Troubleshooting

### Common Issues

1. **Gradient not showing**: Ensure `react-native-linear-gradient` is properly linked
2. **Icons not displaying**: Check that `react-native-vector-icons` is configured correctly
3. **Layout issues**: Verify that the parent container has proper dimensions

### Platform Differences

- **iOS**: Gradients and shadows work natively
- **Android**: May need additional elevation for shadows
- **Web**: Some gradient effects might need fallbacks

## Example Integration

```tsx
// In your main screen
import React from 'react';
import {View, ScrollView} from 'react-native';
import TrendingDealsCard from '../components/TrendingDealsCard';

const HomeScreen = () => {
  const trendingProducts = [
    // Your product data
  ];

  return (
    <ScrollView>
      <View style={{padding: 16}}>
        {trendingProducts.map(product => (
          <TrendingDealsCard
            key={product.id}
            product={product}
            onPress={() => navigation.navigate('ProductDetail', {product})}
            onAddToCart={() => addToCart(product)}
            onFavorite={() => toggleFavorite(product.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
};
```

This trending deals component provides a modern, visually appealing way to showcase products with a professional blue color scheme that matches contemporary e-commerce design trends.


