export const PHPWidget = ({
  ctaProps,
  headerProps,
  navigationTileProps,
  titleProps,
}) => {
  const imageData = usePHPSkuImageData(
    navigationTileProps.map(item => item.skuId),
  );

  const completeData = useMemo(() => {
    // Add loading and error checking
    if (imageData.loading || !imageData.data) {
      return navigationTileProps.map(item => ({
        ...item,
        imageURL: null, // Will show IconImageUnavailable during loading
        isLoading: true,
      }));
    }

    return navigationTileProps.map(item => {
      const product = imageData.data?.productsBySkuIds?.find(
        product => product.skuId === item.skuId,
      );
      const imageURL = product?.primaryImage?.piscesHref;

      // Add fallback logic
      const finalImageURL = imageURL || item.fallbackImageURL || null;

      return {
        ...item,
        imageURL: finalImageURL,
        isLoading: false,
        hasImageError: !finalImageURL, // Track if image is missing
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
          renderItem={({index, item}) => (
            <NavigationTile
              {...item}
              onTilePress={() => item.onNavPress(index)}
            />
          )}
        />
        <WidgetCTA {...ctaProps} />
      </View>
    </View>
  );
};
