import {useState, useEffect, useCallback, useRef} from 'react';

// Mock cache to prevent unnecessary API calls
const imageCache = new Map();

export const usePHPSkuImageData = (skuIds = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const retryCountRef = useRef(0);
  const maxRetries = 3;

  const fetchImageData = useCallback(async skuList => {
    if (!skuList || skuList.length === 0) {
      setData({productsBySkuIds: []});
      setLoading(false);
      return;
    }

    // Check cache first
    const cacheKey = skuList.sort().join(',');
    if (imageCache.has(cacheKey)) {
      setData(imageCache.get(cacheKey));
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Replace this with your actual API endpoint
      const response = await fetch('/api/php/images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({skuIds: skuList}),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      // Validate response structure
      if (!result || !Array.isArray(result.productsBySkuIds)) {
        throw new Error('Invalid response structure');
      }

      // Cache the result
      imageCache.set(cacheKey, result);

      setData(result);
      retryCountRef.current = 0; // Reset retry count on success
    } catch (err) {
      console.error('Failed to fetch PHP SKU image data:', err);
      setError(err);

      // Retry logic
      if (retryCountRef.current < maxRetries) {
        retryCountRef.current += 1;
        console.log(
          `Retrying... Attempt ${retryCountRef.current}/${maxRetries}`,
        );
        setTimeout(() => fetchImageData(skuList), 1000 * retryCountRef.current);
        return;
      }

      // If all retries failed, set empty data to prevent crashes
      setData({productsBySkuIds: []});
    } finally {
      setLoading(false);
    }
  }, []);

  const retry = useCallback(() => {
    retryCountRef.current = 0;
    fetchImageData(skuIds);
  }, [skuIds, fetchImageData]);

  useEffect(() => {
    fetchImageData(skuIds);
  }, [skuIds, fetchImageData]);

  return {
    data,
    loading,
    error,
    retry,
    hasError: !!error,
    isEmpty: data?.productsBySkuIds?.length === 0,
  };
};

// Alternative version for development/testing with mock data
export const useMockPHPSkuImageData = (skuIds = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    // Simulate API delay
    const timer = setTimeout(() => {
      const mockData = {
        productsBySkuIds: skuIds.map((skuId, index) => ({
          skuId,
          primaryImage: {
            // Simulate some SKUs having images and others not
            piscesHref:
              index % 3 === 0
                ? null
                : `https://via.placeholder.com/200x200?text=SKU-${skuId}`,
          },
        })),
      };

      setData(mockData);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [skuIds]);

  return {
    data,
    loading,
    error: null,
    retry: () => {},
    hasError: false,
    isEmpty: false,
  };
};
