import React, { useState } from 'react';
import {
  TouchableOpacity,
  View,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useConstrainedWindowDimensions } from '../hooks/useConstrainedWindowDimensions';
import { BodyText } from '../components/BodyText';
import { AspectSafeImage } from '../components/AspectSafeImage';
import { IconImageUnavailable } from '../components/IconImageUnavailable';
import {
  styles,
  borderRatio,
  screenWidthRatio,
  imageSizeRatio,
} from './NavigationTile.styles';

interface NavigationTileProps {
  categoryId: string;
  categoryName: string;
  imageURL?: string | null;
  onTilePress: () => void;
  isLoading?: boolean;
  hasImageError?: boolean;
  fallbackImageURL?: string;
  skuId?: string;
}

export const NavigationTile: React.FC<NavigationTileProps> = ({
  categoryId,
  categoryName,
  imageURL,
  onTilePress,
  isLoading = false,
  hasImageError = false,
  fallbackImageURL,
  skuId,
}) => {
  const { width } = useConstrainedWindowDimensions();
  const [imageLoadError, setImageLoadError] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const { borderRadius, containerSize, imageSize, tileSize } = React.useMemo(
    () => ({
      borderRadius: width * borderRatio,
      containerSize: width * screenWidthRatio * 1.2,
      imageSize: width * imageSizeRatio,
      tileSize: width * screenWidthRatio,
    }),
    [width],
  );

  if (!categoryId && !categoryName) {
    return null;
  }

  const handleImageError = () => {
    console.log(`Image failed to load for SKU: ${skuId}, URL: ${getImageSource()}`);
    setImageLoadError(true);
    setIsImageLoading(false);
  };

  const handleImageLoad = () => {
    setIsImageLoading(false);
    setImageLoadError(false);
  };

  const handleImageLoadStart = () => {
    setIsImageLoading(true);
    setImageLoadError(false);
  };

  // Determine what to show based on various states
  const shouldShowImage = (): boolean => {
    // Don't show image if:
    // 1. Currently loading data from API
    // 2. No imageURL and no fallback
    // 3. Image failed to load
    if (isLoading) return false;
    if (!imageURL && !fallbackImageURL) return false;
    if (imageLoadError) return false;
    return true;
  };

  const getImageSource = (): string | null => {
    // Try primary imageURL first, then fallback
    return imageURL || fallbackImageURL || null;
  };

  const imageSource = getImageSource();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onTilePress}
      style={[styles.tile, { width: containerSize }]}
    >
      <View style={styles.outerTile}>
        <View
          style={[
            styles.innerTile,
            { borderRadius, height: tileSize, width: tileSize },
          ]}
        >
          {shouldShowImage() && imageSource ? (
            <>
              <AspectSafeImage
                imageURL={imageSource}
                dimensions={{
                  height: imageSize,
                  width: imageSize,
                }}
                accessibilityLabel={`${categoryName} Category Image`}
                accessibilityRole="image"
                onError={handleImageError}
                onLoad={handleImageLoad}
                onLoadStart={handleImageLoadStart}
              />
              <View
                style={[
                  styles.overlayView,
                  { height: tileSize, width: tileSize },
                ]}
              />

              {/* Loading indicator overlay */}
              {isImageLoading && (
                <View
                  style={[
                    styles.loadingOverlay,
                    { height: tileSize, width: tileSize },
                  ]}
                >
                  <ActivityIndicator size="small" color="#666" />
                </View>
              )}
            </>
          ) : (
            <>
              <IconImageUnavailable width={tileSize} height={tileSize} />
              {/* Show loading indicator even when no image during API loading */}
              {isLoading && (
                <View
                  style={[
                    styles.loadingOverlay,
                    { height: tileSize, width: tileSize },
                  ]}
                >
                  <ActivityIndicator size="small" color="#666" />
                </View>
              )}
            </>
          )}
        </View>
        <BodyText size="md" weight={400} style={[styles.tileText]}>
          {categoryName}
        </BodyText>

        {/* Debug info (remove in production) */}
        {__DEV__ && (
          <>
            {hasImageError && (
              <Text style={styles.debugText}>
                No image data for SKU: {skuId}
              </Text>
            )}
            {imageLoadError && (
              <Text style={[styles.debugText, { color: 'orange' }]}>
                Image load failed: {imageSource}
              </Text>
            )}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}; 