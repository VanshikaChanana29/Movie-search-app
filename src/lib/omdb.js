/**
 * OMDB API Client
 * 
 * A simple client for interacting with the OMDB API
 * Base URL: https://www.omdbapi.com/
 */

// Get API key from environment variables
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

/**
 * Search for movies by title
 * @param {string} query - Search query
 * @param {number} page - Page number (default: 1)
 * @param {string} type - Type filter (movie, series, episode) (optional)
 * @param {string} year - Year filter (optional)
 * @returns {Promise<{data: Object, error: string|null}>} Search results or error
 */
export const searchMovies = async (query, page = 1, type = '', year = '') => {
  try {
    // Create URL with parameters
    const url = new URL(BASE_URL);
    url.searchParams.append('apikey', API_KEY);
    url.searchParams.append('s', query);
    url.searchParams.append('page', page);
    
    // Add optional parameters if provided
    if (type) url.searchParams.append('type', type);
    if (year) url.searchParams.append('y', year);
    
    // Create AbortController for request cancellation
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout
    
    // Make the request
    const response = await fetch(url.toString(), {
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // OMDB returns { Response: "False", Error: "..." } on error
    if (data.Response === "False") {
      return { data: null, error: data.Error };
    }
    
    return { data, error: null };
  } catch (error) {
    // Handle network errors, timeouts, etc.
    return { 
      data: null, 
      error: error.name === 'AbortError' 
        ? 'Request timed out' 
        : `Error fetching data: ${error.message}` 
    };
  }
};

/**
 * Get movie details by IMDB ID
 * @param {string} imdbId - IMDB ID
 * @returns {Promise<{data: Object, error: string|null}>} Movie details or error
 */
export const getMovieDetails = async (imdbId) => {
  try {
    // Create URL with parameters
    const url = new URL(BASE_URL);
    url.searchParams.append('apikey', API_KEY);
    url.searchParams.append('i', imdbId);
    url.searchParams.append('plot', 'full');
    
    // Create AbortController for request cancellation
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout
    
    // Make the request
    const response = await fetch(url.toString(), {
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // OMDB returns { Response: "False", Error: "..." } on error
    if (data.Response === "False") {
      return { data: null, error: data.Error };
    }
    
    return { data, error: null };
  } catch (error) {
    // Handle network errors, timeouts, etc.
    return { 
      data: null, 
      error: error.name === 'AbortError' 
        ? 'Request timed out' 
        : `Error fetching data: ${error.message}` 
    };
  }
};

export default {
  searchMovies,
  getMovieDetails
};