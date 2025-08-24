import React, { useRef } from 'react';
import MovieCard from './MovieCard';
import LoadingPlaceholder from './LoadingPlaceholder';
import useInfiniteScroll from '../hooks/useInfiniteScroll';

/**
 * MovieGrid component for displaying a grid of movie cards with infinite scroll
 * 
 * @param {Object} props - Component props
 * @param {Array} props.movies - Array of movie objects
 * @param {boolean} props.isLoading - Whether more movies are being loaded
 * @param {boolean} props.hasMore - Whether there are more movies to load
 * @param {Function} props.onLoadMore - Function to call when more movies should be loaded
 * @param {string} props.error - Error message, if any
 * @param {string} props.searchQuery - Current search query
 */
const MovieGrid = ({ 
  movies = [], 
  isLoading = false, 
  hasMore = false, 
  onLoadMore = () => {}, 
  error = null,
  searchQuery = ''
}) => {
  // Reference to the sentinel element for infinite scrolling
  const sentinelRef = useRef(null);
  
  // Use the infinite scroll hook
  const isLoadingMore = useInfiniteScroll(sentinelRef, {
    hasMore,
    onLoadMore,
    threshold: 0.5
  });
  
  // If there's an error, display it
  if (error) {
    return (
      <div style={{ width: '100%', textAlign: 'center', padding: '2.5rem 0' }}>
        <div style={{
          backgroundColor: 'rgba(229, 9, 20, 0.1)',
          border: '1px solid rgba(229, 9, 20, 0.3)',
          color: 'var(--color-accent)',
          padding: '1rem',
          borderRadius: '0.75rem',
          margin: '0 auto',
          maxWidth: '36rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
        }}>
          <p style={{ fontWeight: '600', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Oops! Something went wrong</p>
          <p style={{ marginBottom: '1rem' }}>{error}</p>
          
          {/* Suggestions for common errors */}
          {error.includes("not found") && (
            <div style={{
              marginBottom: '1rem',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              padding: '0.75rem',
              borderRadius: '0.5rem'
            }}>
              <p style={{ fontWeight: '600' }}>Suggestions:</p>
              <ul style={{ listStyleType: 'disc', listStylePosition: 'inside', textAlign: 'left', marginTop: '0.5rem' }}>
                <li>Check your spelling</li>
                <li>Try a more complete search term</li>
                <li>Use more general keywords</li>
              </ul>
            </div>
          )}
          
          <button
            onClick={() => onLoadMore()}
            className="btn btn-accent"
            style={{ marginTop: '0.75rem' }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
  
  // If there are no movies and we're not loading, show empty state
  if (movies.length === 0 && !isLoading) {
    return (
      <div style={{ width: '100%', textAlign: 'center', padding: '2.5rem 0' }}>
        <div style={{
          backgroundColor: 'var(--color-card)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '2rem 1rem',
          borderRadius: '0.75rem',
          margin: '0 auto',
          maxWidth: '36rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
        }}>
          {searchQuery ? (
            <>
              <p style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--color-text)' }}>
                No results found
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                We couldn't find any movies matching "{searchQuery}"
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.5rem' }}>
                Try a more complete search term. For example:
              </p>
              <div style={{
                marginTop: '1rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                {['batman', 'star wars', 'avengers', 'inception'].map(suggestion => (
                  <a
                    key={suggestion}
                    href={`/?q=${encodeURIComponent(suggestion)}`}
                    style={{
                      padding: '0.25rem 0.75rem',
                      backgroundColor: 'var(--color-primary)',
                      color: 'white',
                      borderRadius: '9999px',
                      fontSize: '0.875rem',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0284c7'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                  >
                    {suggestion}
                  </a>
                ))}
              </div>
            </>
          ) : (
            <>
              <p style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--color-text)' }}>
                Search for movies
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                Use the search bar above to find movies, TV shows, and more.
              </p>
            </>
          )}
        </div>
      </div>
    );
  }
  
  // If we're initially loading (no movies yet), show a grid placeholder
  if (isLoading && movies.length === 0) {
    return <LoadingPlaceholder type="grid" count={10} />;
  }
  
  return (
    <div style={{ width: '100%' }}>
      {/* Movie grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem',
        padding: '0 1rem'
      }}>
        {movies.map(movie => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
      
      {/* Loading indicator or sentinel for infinite scroll */}
      {(isLoading || isLoadingMore) && (
        <div style={{ padding: '2rem 0', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: '4rem', height: '4rem' }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              border: '4px solid rgba(255, 255, 255, 0.1)',
              borderTopColor: 'var(--color-primary)',
              animation: 'spin 1s linear infinite'
            }}></div>
            <div style={{
              position: 'absolute',
              top: '0.5rem',
              left: '0.5rem',
              width: '3rem',
              height: '3rem',
              borderRadius: '50%',
              border: '4px solid rgba(255, 255, 255, 0.05)',
              borderTopColor: 'var(--color-accent)',
              animation: 'spin 0.8s linear infinite'
            }}></div>
          </div>
        </div>
      )}
      
      {/* Sentinel element for infinite scroll */}
      {!isLoading && hasMore && (
        <div ref={sentinelRef} style={{ height: '5rem', width: '100%' }} />
      )}
      
      {/* End of results message */}
      {!isLoading && !hasMore && movies.length > 0 && (
        <div style={{
          textAlign: 'center',
          padding: '2rem 0',
          color: 'rgba(255, 255, 255, 0.6)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          marginTop: '1.5rem'
        }}>
          <svg
            style={{
              width: '2rem',
              height: '2rem',
              margin: '0 auto 0.5rem auto',
              color: 'rgba(255, 255, 255, 0.3)'
            }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
            />
          </svg>
          <p style={{ fontSize: '1.125rem', fontWeight: '500' }}>End of results</p>
          <p style={{ fontSize: '0.875rem' }}>You've seen all the movies matching your search</p>
        </div>
      )}
    </div>
  );
};

export default MovieGrid;