import { useState, useEffect, useCallback, useRef } from 'react';

// Types
interface PrimaryImage {
  piscesHref?: string | null;
}

interface Product {
  skuId: string;
  primaryImage?: PrimaryImage | null;
}

interface ImageDataResponse {
  productsBySkuIds: Product[];
}

interface UseImageDataReturn {
  data: ImageDataResponse | null;
  loading: boolean;
  error: Error | null;
  retry: () => void;
  hasError: boolean;
  isEmpty: boolean;
}

// Mock cache to prevent unnecessary API calls
const imageCache = new Map<string, ImageDataResponse>();

export const usePHPSkuImageData = (skuIds: string[] = []): UseImageDataReturn => {
  const [data, setData] = useState<ImageDataResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const retryCountRef = useRef<number>(0);
  const maxRetries = 3;

  const fetchImageData = useCallback(async (skuList: string[]) => {
    if (!skuList || skuList.length === 0) {
      setData({ productsBySkuIds: [] });
      setLoading(false);
      return;
    }

    // Check cache first
    const cacheKey = skuList.sort().join(',');
    if (imageCache.has(cacheKey)) {
      const cachedData = imageCache.get(cacheKey);
      if (cachedData) {
        setData(cachedData);
        setLoading(false);
        return;
      }
    }

    try {
      setLoading(true);
      setError(null);

      // Log the attempt for debugging
      console.log('Fetching image data for SKUs:', skuList);

      // Replace this with your actual API endpoint
      const response = await fetch('/api/php/images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ skuIds: skuList }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ImageDataResponse = await response.json();

      // Validate response structure
      if (!result || !Array.isArray(result.productsBySkuIds)) {
        throw new Error('Invalid response structure from PHP image API');
      }

      // Log successful response for debugging
      console.log('Successfully fetched image data:', result);

      // Cache the result
      imageCache.set(cacheKey, result);

      setData(result);
      retryCountRef.current = 0; // Reset retry count on success
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      console.error('Failed to fetch PHP SKU image data:', errorMessage);
      
      const error = new Error(`Failed to fetch image data: ${errorMessage}`);
      setError(error);

      // Retry logic
      if (retryCountRef.current < maxRetries) {
        retryCountRef.current += 1;
        console.log(`Retrying... Attempt ${retryCountRef.current}/${maxRetries}`);
        setTimeout(() => fetchImageData(skuList), 1000 * retryCountRef.current);
        return;
      }

      // If all retries failed, set empty data to prevent crashes
      console.warn('All retry attempts failed, setting empty data');
      setData({ productsBySkuIds: [] });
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
export const useMockPHPSkuImageData = (skuIds: string[] = []): UseImageDataReturn => {
  const [data, setData] = useState<ImageDataResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);

    // Simulate API delay
    const timer = setTimeout(() => {
      const mockData: ImageDataResponse = {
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

      console.log('Mock data generated:', mockData);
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