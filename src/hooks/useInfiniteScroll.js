import { useEffect, useCallback, useState } from 'react';

/**
 * Custom hook for implementing infinite scroll functionality
 * 
 * @param {React.RefObject} ref - Reference to the element to observe
 * @param {Object} options - Configuration options
 * @param {boolean} options.hasMore - Whether there are more items to load
 * @param {Function} options.onLoadMore - Callback function to load more items
 * @param {number} options.threshold - IntersectionObserver threshold (0-1)
 * @param {number} options.rootMargin - IntersectionObserver rootMargin
 * @returns {boolean} isLoading - Whether more items are currently being loaded
 */
const useInfiniteScroll = (
  ref,
  { 
    hasMore = false, 
    onLoadMore = () => {}, 
    threshold = 0.1,
    rootMargin = '0px'
  }
) => {
  const [isLoading, setIsLoading] = useState(false);

  // Create a callback for the intersection observer
  const handleObserver = useCallback(
    (entries) => {
      const [entry] = entries;
      
      // If the element is intersecting (visible) and we have more items to load
      if (entry.isIntersecting && hasMore && !isLoading) {
        setIsLoading(true);
        
        // Call the onLoadMore callback and reset loading state when done
        Promise.resolve(onLoadMore())
          .finally(() => {
            setIsLoading(false);
          });
      }
    },
    [hasMore, onLoadMore, isLoading]
  );

  useEffect(() => {
    // Get the current ref value
    const currentRef = ref.current;
    
    // If we don't have a ref or there are no more items, don't do anything
    if (!currentRef || !hasMore) return;

    // Create an IntersectionObserver
    const observer = new IntersectionObserver(handleObserver, {
      root: null, // Use the viewport as the root
      rootMargin,
      threshold,
    });

    // Start observing the element
    observer.observe(currentRef);

    // Clean up the observer when the component unmounts or dependencies change
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, hasMore, handleObserver, rootMargin, threshold]);

  return isLoading;
};

export default useInfiniteScroll;