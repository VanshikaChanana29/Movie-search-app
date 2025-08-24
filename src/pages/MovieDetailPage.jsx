import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails } from '../lib/omdb';
import LoadingPlaceholder from '../components/LoadingPlaceholder';
import useLocalStorage from '../hooks/useLocalStorage';
import useQueryCache from '../hooks/useQueryCache';

/**
 * MovieDetailPage component for displaying detailed information about a movie
 */
const MovieDetailPage = () => {
  const { id } = useParams();
  const queryCache = useQueryCache();
  
  // State for movie details, loading, and error
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Use local storage for favorites
  const [favorites, setFavorites] = useLocalStorage('movie-favorites', []);
  
  // Check if this movie is in favorites
  const isFavorite = favorites.some(fav => fav.imdbID === id);
  
  // Toggle favorite status
  const toggleFavorite = () => {
    if (!movie) return;
    
    if (isFavorite) {
      // Remove from favorites
      setFavorites(favorites.filter(fav => fav.imdbID !== id));
    } else {
      // Add to favorites
      const { Title, Year, Poster, Type, imdbID } = movie;
      setFavorites([...favorites, { imdbID, Title, Year, Poster, Type }]);
    }
  };
  
  // Fetch movie details
  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        // Create cache key
        const cacheKey = `movie:${id}`;
        
        // Try to get from cache or fetch new data
        const result = await queryCache.getOrSet(
          cacheKey,
          async () => getMovieDetails(id),
          // Cache for 1 hour
          60 * 60 * 1000
        );
        
        if (result.error) {
          setError(result.error);
          return;
        }
        
        if (result.data) {
          setMovie(result.data);
        } else {
          setError('Movie not found');
        }
      } catch (err) {
        setError(`Failed to fetch movie details: ${err.message}`);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchMovieDetails();
  }, [id, queryCache]);
  
  // Placeholder image for missing posters
  const placeholderImage = 'https://via.placeholder.com/300x450?text=No+Poster+Available';
  
  // If loading, show placeholder
  if (isLoading) {
    return (
      <div className="container">
        <LoadingPlaceholder type="detail" />
      </div>
    );
  }
  
  // If error, show error message
  if (error) {
    return (
      <div className="container">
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
          <p style={{ fontWeight: '600' }}>Error</p>
          <p>{error}</p>
          <Link
            to="/"
            className="btn btn-primary"
            style={{ marginTop: '0.75rem', display: 'inline-block' }}
          >
            Back to Search
          </Link>
        </div>
      </div>
    );
  }
  
  // If no movie, show not found message
  if (!movie) {
    return (
      <div className="container">
        <div style={{
          backgroundColor: 'var(--color-card)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '2rem 1rem',
          borderRadius: '0.75rem',
          margin: '0 auto',
          maxWidth: '36rem',
          textAlign: 'center',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
        }}>
          <p style={{
            fontSize: '1.25rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: 'var(--color-text)'
          }}>
            Movie not found
          </p>
          <Link
            to="/"
            className="btn btn-primary"
            style={{ marginTop: '0.75rem', display: 'inline-block' }}
          >
            Back to Search
          </Link>
        </div>
      </div>
    );
  }
  
  // Format the poster URL or use placeholder
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : placeholderImage;
  
  return (
    <div className="container">
      {/* Back button */}
      <div style={{ marginBottom: '2rem' }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            color: 'var(--color-primary)',
            fontWeight: '500',
            textDecoration: 'none',
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#0284c7'}
          onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
        >
          <svg
            style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Search
        </Link>
      </div>
      
      <div className="card" style={{ overflow: 'hidden' }}>
        {/* Movie header with backdrop */}
        <div style={{
          position: 'relative',
          backgroundColor: 'var(--color-dark)',
          height: '12rem',
          overflow: 'hidden'
        }}>
          {/* Backdrop image - blurred poster as background */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${posterUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(8px)',
              opacity: 0.5
            }}
          ></div>
          
          {/* Gradient overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, var(--color-dark), rgba(18, 18, 18, 0.8), transparent)'
          }}></div>
          
          {/* Content */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'flex-end'
          }}>
            <h1 style={{
              fontSize: '2rem',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: '700',
              color: 'white',
              marginRight: 'auto'
            }}>
              {movie.Title}
            </h1>
            
            {/* Favorite button */}
            <button
              onClick={toggleFavorite}
              style={{
                padding: '0.75rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                backdropFilter: 'blur(4px)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                color: isFavorite ? 'var(--color-gold)' : 'white'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <svg
                style={{ width: '1.75rem', height: '1.75rem' }}
                fill={isFavorite ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
              </svg>
            </button>
          </div>
        </div>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          '@media (min-width: 768px)': {
            flexDirection: 'row'
          }
        }}>
          {/* Movie poster */}
          <div style={{
            '@media (min-width: 768px)': {
              flexShrink: 0,
              marginTop: '-8rem',
              marginLeft: '1.5rem',
              position: 'relative',
              zIndex: 10
            }
          }}>
            <img
              src={posterUrl}
              alt={`${movie.Title} poster`}
              style={{
                height: 'auto',
                width: '100%',
                maxWidth: '300px',
                objectFit: 'cover',
                borderRadius: '0.5rem',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                margin: '0 auto'
              }}
              loading="lazy"
            />
          </div>
          
          {/* Movie details */}
          <div style={{
            padding: '1.5rem',
            flex: 1
          }}>
            {/* Year, runtime, genre */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              color: 'rgba(255, 255, 255, 0.7)',
              marginBottom: '1.5rem',
              gap: '1rem'
            }}>
              <span style={{ fontWeight: '500' }}>{movie.Year}</span>
              
              {movie.Runtime !== 'N/A' && (
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <svg
                    style={{ width: '1rem', height: '1rem', marginRight: '0.25rem' }}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  {movie.Runtime}
                </span>
              )}
              
              {movie.Rated !== 'N/A' && (
                <span style={{
                  padding: '0.25rem 0.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '0.25rem',
                  fontSize: '0.75rem',
                  fontWeight: '500'
                }}>
                  {movie.Rated}
                </span>
              )}
              
              {/* IMDB Rating */}
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginLeft: 'auto'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-gold)',
                    color: 'var(--color-dark)',
                    fontWeight: '700',
                    fontSize: '1.125rem'
                  }}>
                    {movie.imdbRating}
                  </div>
                  <span style={{
                    marginLeft: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>IMDb Rating</span>
                </div>
              )}
            </div>
            
            {/* Genre tags */}
            {movie.Genre && movie.Genre !== 'N/A' && (
              <div style={{ marginBottom: '1.5rem' }}>
                {movie.Genre.split(', ').map(genre => (
                  <span
                    key={genre}
                    style={{
                      display: 'inline-block',
                      backgroundColor: 'rgba(14, 165, 233, 0.1)',
                      color: 'var(--color-primary)',
                      borderRadius: '9999px',
                      padding: '0.25rem 0.75rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginRight: '0.5rem',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}
            
            {/* Plot */}
            {movie.Plot && movie.Plot !== 'N/A' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h2 style={{
                  fontSize: '1.25rem',
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: '600',
                  color: 'var(--color-text)',
                  marginBottom: '0.75rem'
                }}>Plot</h2>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  lineHeight: '1.625'
                }}>{movie.Plot}</p>
              </div>
            )}
            
            {/* Cast & Crew */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              '@media (min-width: 768px)': {
                gridTemplateColumns: 'repeat(2, 1fr)'
              },
              columnGap: '2rem',
              rowGap: '1rem',
              marginBottom: '1.5rem'
            }}>
              {/* Director */}
              {movie.Director && movie.Director !== 'N/A' && (
                <div>
                  <h3 style={{
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'rgba(255, 255, 255, 0.5)',
                    marginBottom: '0.25rem'
                  }}>Director</h3>
                  <p style={{
                    color: 'var(--color-text)',
                    fontWeight: '500'
                  }}>{movie.Director}</p>
                </div>
              )}
              
              {/* Writer */}
              {movie.Writer && movie.Writer !== 'N/A' && (
                <div>
                  <h3 style={{
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'rgba(255, 255, 255, 0.5)',
                    marginBottom: '0.25rem'
                  }}>Writer</h3>
                  <p style={{
                    color: 'var(--color-text)',
                    fontWeight: '500'
                  }}>{movie.Writer}</p>
                </div>
              )}
              
              {/* Actors */}
              {movie.Actors && movie.Actors !== 'N/A' && (
                <div style={{
                  gridColumn: '1 / -1'
                }}>
                  <h3 style={{
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'rgba(255, 255, 255, 0.5)',
                    marginBottom: '0.25rem'
                  }}>Cast</h3>
                  <p style={{
                    color: 'var(--color-text)',
                    fontWeight: '500'
                  }}>{movie.Actors}</p>
                </div>
              )}
            </div>
            
            {/* Awards */}
            {movie.Awards && movie.Awards !== 'N/A' && (
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: 'rgba(255, 193, 7, 0.1)',
                borderLeftWidth: '4px',
                borderLeftColor: 'var(--color-gold)',
                borderTopRightRadius: '0.25rem',
                borderBottomRightRadius: '0.25rem'
              }}>
                <div style={{ display: 'flex' }}>
                  <svg style={{
                    width: '1.5rem',
                    height: '1.5rem',
                    color: 'var(--color-gold)',
                    marginRight: '0.75rem'
                  }} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zm7-10a1 1 0 01.707.293l.707.707L15 4.414A1 1 0 0116.414 6L14 8.414l.293.293a1 1 0 11-1.414 1.414L12 9.414l-.293.293a1 1 0 01-1.414-1.414L10.586 8 8.707 6.707a1 1 0 011-1.414l.293.293L10.586 6l.707-.707A1 1 0 0112 5z" clipRule="evenodd" />
                  </svg>
                  <div style={{ color: 'var(--color-gold)' }}>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Awards</h3>
                    <p>{movie.Awards}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;