import React, {useState} from 'react';
import {
  TouchableOpacity,
  View,
  Image,
  ActivityIndicator,
  Text,
} from 'react-native';
import {useConstrainedWindowDimensions} from '../hooks/useConstrainedWindowDimensions';
import {BodyText} from '../components/BodyText';
import {AspectSafeImage} from '../components/AspectSafeImage';
import {IconImageUnavailable} from '../components/IconImageUnavailable';
import {
  styles,
  borderRatio,
  screenWidthRatio,
  imageSizeRatio,
} from './NavigationTile.styles';

export const NavigationTile = ({
  categoryId,
  categoryName,
  imageURL,
  onTilePress,
  isLoading = false,
  hasImageError = false,
  fallbackImageURL,
}) => {
  const {width} = useConstrainedWindowDimensions();
  const [imageLoadError, setImageLoadError] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const {borderRadius, containerSize, imageSize, tileSize} = React.useMemo(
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
    setImageLoadError(true);
    setIsImageLoading(false);
  };

  const handleImageLoad = () => {
    setIsImageLoading(false);
    setImageLoadError(false);
  };

  // Determine what to show based on various states
  const shouldShowImage = () => {
    // Don't show image if:
    // 1. Currently loading data
    // 2. No imageURL and no fallback
    // 3. Image failed to load
    if (isLoading) return false;
    if (!imageURL && !fallbackImageURL) return false;
    if (imageLoadError) return false;
    return true;
  };

  const getImageSource = () => {
    // Try primary imageURL first, then fallback
    return imageURL || fallbackImageURL;
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onTilePress}
      style={[styles.tile, {width: containerSize}]}>
      <View style={styles.outerTile}>
        <View
          style={[
            styles.innerTile,
            {borderRadius, height: tileSize, width: tileSize},
          ]}>
          {shouldShowImage() ? (
            <>
              <AspectSafeImage
                imageURL={getImageSource()}
                dimensions={{
                  height: imageSize,
                  width: imageSize,
                }}
                accessibilityLabel="Category Image"
                accessibilityRole="image"
                onError={handleImageError}
                onLoad={handleImageLoad}
              />
              <View
                style={[
                  styles.overlayView,
                  {height: tileSize, width: tileSize},
                ]}
              />

              {/* Loading indicator overlay */}
              {isImageLoading && (
                <View
                  style={[
                    styles.loadingOverlay,
                    {height: tileSize, width: tileSize},
                  ]}>
                  <ActivityIndicator size="small" color="#666" />
                </View>
              )}
            </>
          ) : (
            <IconImageUnavailable width={tileSize} height={tileSize} />
          )}
        </View>
        <BodyText size="md" weight={400} style={[styles.tileText]}>
          {categoryName}
        </BodyText>

        {/* Debug info (remove in production) */}
        {__DEV__ && hasImageError && (
          <Text style={styles.debugText}>No image data for SKU</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};
