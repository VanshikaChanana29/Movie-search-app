import { useRef, useCallback } from 'react';

/**
 * Custom hook for caching query results with TTL (Time To Live)
 * 
 * @returns {Object} Cache methods: get, set, has, invalidate, clear
 */
const useQueryCache = () => {
  // Use a ref to maintain the cache across renders
  const cacheRef = useRef(new Map());
  
  // Default TTL is 5 minutes (in milliseconds)
  const DEFAULT_TTL = 5 * 60 * 1000;

  /**
   * Set a value in the cache with an optional TTL
   * 
   * @param {string} key - The cache key
   * @param {any} value - The value to cache
   * @param {number} ttl - Time to live in milliseconds (default: 5 minutes)
   */
  const set = useCallback((key, value, ttl = DEFAULT_TTL) => {
    const expiresAt = Date.now() + ttl;
    cacheRef.current.set(key, { value, expiresAt });
  }, []);

  /**
   * Get a value from the cache
   * 
   * @param {string} key - The cache key
   * @returns {any|null} The cached value or null if not found or expired
   */
  const get = useCallback((key) => {
    const cached = cacheRef.current.get(key);
    
    // If not in cache or expired, return null
    if (!cached || cached.expiresAt < Date.now()) {
      if (cached) {
        // Remove expired item
        cacheRef.current.delete(key);
      }
      return null;
    }
    
    return cached.value;
  }, []);

  /**
   * Check if a key exists in the cache and is not expired
   * 
   * @param {string} key - The cache key
   * @returns {boolean} Whether the key exists and is not expired
   */
  const has = useCallback((key) => {
    const cached = cacheRef.current.get(key);
    
    if (!cached || cached.expiresAt < Date.now()) {
      if (cached) {
        // Remove expired item
        cacheRef.current.delete(key);
      }
      return false;
    }
    
    return true;
  }, []);

  /**
   * Invalidate a specific cache entry
   * 
   * @param {string} key - The cache key to invalidate
   */
  const invalidate = useCallback((key) => {
    cacheRef.current.delete(key);
  }, []);

  /**
   * Clear the entire cache
   */
  const clear = useCallback(() => {
    cacheRef.current.clear();
  }, []);

  /**
   * Get or set a value in the cache
   * If the key doesn't exist or is expired, call the fetcher function and cache the result
   * 
   * @param {string} key - The cache key
   * @param {Function} fetcher - Function to call if cache miss
   * @param {number} ttl - Time to live in milliseconds
   * @returns {Promise<any>} The cached or fetched value
   */
  const getOrSet = useCallback(async (key, fetcher, ttl = DEFAULT_TTL) => {
    // Check if we have a valid cached value
    const cachedValue = get(key);
    if (cachedValue !== null) {
      return cachedValue;
    }
    
    // If not, call the fetcher function
    const value = await fetcher();
    // Cache the result
    set(key, value, ttl);
    return value;
  }, [get, set]);

  return {
    get,
    set,
    has,
    invalidate,
    clear,
    getOrSet
  };
};

export default useQueryCache;