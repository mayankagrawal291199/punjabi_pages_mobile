import React, { useMemo } from 'react';
import { View, FlatList } from 'react-native';
import { usePHPSkuImageData } from '../hooks/usePHPSkuImageData';
import { Header } from './Header';
import { Title } from './Title';
import { NavigationTile } from './NavigationTile';
import { WidgetCTA } from './WidgetCTA';
import { styles } from './PHPWidget.styles';

interface IProps {
  ctaProps: any;
  headerProps: any;
  navigationTileProps: Array<{
    skuId: string;
    categoryId: string;
    categoryName: string;
    onNavPress: (index: number) => void;
    fallbackImageURL?: string;
  }>;
  titleProps: any;
}

export const PHPWidget: React.FC<IProps> = ({ 
  ctaProps, 
  headerProps, 
  navigationTileProps, 
  titleProps 
}) => {
  const imageData = usePHPSkuImageData(navigationTileProps.map((item) => item.skuId));

  const completeData = useMemo(() => {
    // Handle loading state
    if (imageData.loading || !imageData.data) {
      return navigationTileProps.map((item) => ({
        ...item,
        imageURL: null,
        isLoading: true,
        hasImageError: false,
      }));
    }

    // Handle error state
    if (imageData.hasError) {
      return navigationTileProps.map((item) => ({
        ...item,
        imageURL: item.fallbackImageURL || null,
        isLoading: false,
        hasImageError: true,
      }));
    }

    // Process successful data
    return navigationTileProps.map((item) => {
      const product = imageData.data?.productsBySkuIds?.find(
        (product) => product.skuId === item.skuId
      );
      
      const imageURL = product?.primaryImage?.piscesHref;
      const finalImageURL = imageURL || item.fallbackImageURL || null;
      
      return {
        ...item,
        imageURL: finalImageURL,
        isLoading: false,
        hasImageError: !finalImageURL, // Track if no image is available
      };
    });
  }, [navigationTileProps, imageData]);

  return (
    <View style={[styles.container]}>
      <Header {...headerProps} />
      <View style={styles.bodyContainer}>
        <Title {...titleProps} />
        <FlatList
          style={styles.flatListContainer}
          contentContainerStyle={styles.flatListContentContainer}
          scrollEnabled={false}
          data={completeData}
          horizontal
          renderItem={({ index, item }) => (
            <NavigationTile 
              {...item} 
              onTilePress={() => item.onNavPress(index)} 
            />
          )}
          keyExtractor={(item, index) => `${item.skuId}-${index}`}
        />
        <WidgetCTA {...ctaProps} />
      </View>
    </View>
  );
}; 