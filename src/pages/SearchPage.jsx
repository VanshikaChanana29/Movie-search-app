import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import { searchMovies } from '../lib/omdb';
import useQueryCache from '../hooks/useQueryCache';

/**
 * SearchPage component for searching and displaying movies
 */
const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const queryCache = useQueryCache();
  
  // Get query from URL
  const query = searchParams.get('q') || '';
  
  // State for movies, loading, error, and pagination
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  
  // Filters state
  const [year, setYear] = useState(searchParams.get('y') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  
  // Reset state when query changes
  useEffect(() => {
    setMovies([]);
    setPage(1);
    setTotalResults(0);
    setError(null);
    
    // Update year and type from URL
    setYear(searchParams.get('y') || '');
    setType(searchParams.get('type') || '');
  }, [query, searchParams]);
  
  // Function to fetch movies
  const fetchMovies = useCallback(async (searchQuery, pageNum = 1, resetResults = false) => {
    // If no query, reset and return
    if (!searchQuery.trim()) {
      setMovies([]);
      setTotalResults(0);
      setError(null);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Create cache key based on search parameters
      const cacheKey = `search:${searchQuery}:${pageNum}:${year}:${type}`;
      
      // Try to get from cache or fetch new data
      const result = await queryCache.getOrSet(
        cacheKey,
        async () => searchMovies(searchQuery, pageNum, type, year),
        // Cache for 5 minutes
        5 * 60 * 1000
      );
      
      if (result.error) {
        // If no results found and it's the first page, try to suggest similar terms
        if (pageNum === 1 && resetResults) {
          // Common movie name suffixes to try
          const commonTerms = ['man', 'wars', 'movie', 'show'];
          
          // Try adding common suffixes if the search term might be incomplete
          if (searchQuery.length >= 3) {
            for (const term of commonTerms) {
              if (searchQuery.endsWith(term.substring(0, 1))) {
                // Try the full suffix
                const expandedQuery = searchQuery + term.substring(1);
                const expandedResult = await searchMovies(expandedQuery, 1, type, year);
                
                if (!expandedResult.error && expandedResult.data?.Search?.length > 0) {
                  // We found results with the expanded query
                  if (resetResults) {
                    setMovies(expandedResult.data.Search || []);
                  } else {
                    // Filter out duplicates based on imdbID
                    setMovies(prevMovies => {
                      const existingIds = new Set(prevMovies.map(movie => movie.imdbID));
                      const newMovies = (expandedResult.data.Search || []).filter(movie => !existingIds.has(movie.imdbID));
                      return [...prevMovies, ...newMovies];
                    });
                  }
                  
                  setTotalResults(parseInt(expandedResult.data.totalResults, 10) || 0);
                  setError(null);
                  setIsLoading(false);
                  return;
                }
              }
            }
          }
        }
        
        setError(result.error);
        return;
      }
      
      if (result.data) {
        const { Search, totalResults: total } = result.data;
        
        // Update state with new data
        if (resetResults) {
          setMovies(Search || []);
        } else {
          // Filter out duplicates based on imdbID
          setMovies(prevMovies => {
            const existingIds = new Set(prevMovies.map(movie => movie.imdbID));
            const newMovies = (Search || []).filter(movie => !existingIds.has(movie.imdbID));
            return [...prevMovies, ...newMovies];
          });
        }
        
        setTotalResults(parseInt(total, 10) || 0);
      }
    } catch (err) {
      setError(`Failed to fetch movies: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [queryCache, year, type]);
  
  // Initial fetch when query changes
  useEffect(() => {
    if (query) {
      fetchMovies(query, 1, true);
    }
  }, [query, fetchMovies]);
  
  // Handle search from SearchBar
  const handleSearch = () => {
    // SearchBar component will update the URL, which will trigger the useEffect above
    // No need to do anything here as the URL change will trigger the useEffect
  };
  
  // Load more movies for infinite scroll
  const handleLoadMore = useCallback(() => {
    if (isLoading || !query || movies.length >= totalResults) return;
    
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(query, nextPage);
  }, [isLoading, query, movies.length, totalResults, page, fetchMovies]);
  
  // Check if there are more movies to load
  const hasMore = movies.length < totalResults;
  
  return (
    <div className="container">
      <div style={{
        maxWidth: '48rem',
        margin: '0 auto',
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: '700',
          marginBottom: '1rem',
          color: 'var(--color-text)'
        }}>
          Discover Movies
        </h1>
        <p style={{
          fontSize: '1.125rem',
          color: 'rgba(255, 255, 255, 0.7)',
          marginBottom: '2rem'
        }}>
          Search for your favorite movies, TV shows, and more
        </p>
        
        <div style={{ marginBottom: '2rem' }}>
          <SearchBar
            onSearch={handleSearch}
            isLoading={isLoading && movies.length === 0}
            initialQuery={query}
          />
        </div>
        
        {/* Popular searches */}
        {!query && (
          <div style={{ marginTop: '1.5rem' }}>
            <p style={{
              fontSize: '0.875rem',
              color: 'rgba(255, 255, 255, 0.5)',
              marginBottom: '0.75rem'
            }}>
              Popular searches:
            </p>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.5rem'
            }}>
              {['batman', 'star wars', 'avengers', 'harry potter', 'lord of the rings'].map(term => (
                <Link
                  key={term}
                  to={`/?q=${encodeURIComponent(term)}`}
                  style={{
                    padding: '0.25rem 0.75rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'var(--color-text)',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Filters (optional) */}
      {query && (
        <div style={{
          marginBottom: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '600',
            color: 'var(--color-text)'
          }}>
            {totalResults > 0 ? (
              <span>Found {totalResults} results for "{query}"</span>
            ) : (
              <span>Results for "{query}"</span>
            )}
          </h2>
          
          {/* TODO: Implement filters for year and type */}
        </div>
      )}
      
      <MovieGrid
        movies={movies}
        isLoading={isLoading}
        hasMore={hasMore}
        onLoadMore={handleLoadMore}
        error={error}
        searchQuery={query}
      />
    </div>
  );
};

export default SearchPage;