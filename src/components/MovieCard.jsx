import React from 'react';
import { Link } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';

const MovieCard = ({ movie }) => {
  const { imdbID, Title, Year, Poster, Type } = movie;
  
  const [favorites, setFavorites] = useLocalStorage('movie-favorites', []);
  
  const isFavorite = favorites.some(fav => fav.imdbID === imdbID);
  
  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.imdbID !== imdbID));
    } else {
      setFavorites([...favorites, { imdbID, Title, Year, Poster, Type }]);
    }
  };
  
  const placeholderImage = 'https://via.placeholder.com/300x450?text=No+Poster+Available';
  
  const posterUrl = Poster && Poster !== 'N/A' ? Poster : placeholderImage;
  
  return (
    <Link
      to={`/movie/${imdbID}`}
      className="card"
    >
      <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#1f2937', height: '360px' }}>
        <div className="poster-overlay" style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent 70%), linear-gradient(to right, rgba(0,0,0,0.4), transparent 50%)',
          zIndex: 10,
          opacity: 0,
          transition: 'opacity 0.3s ease'
        }}></div>
        
        <img
          src={posterUrl}
          alt={`${Title} poster`}
          className="poster-image"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease-in-out'
          }}
          loading="lazy"
        />
        
        <button
          onClick={toggleFavorite}
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            width="20"
            height="20"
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
        
        <div className="movie-type-badge">
          {Type}
        </div>
        
        <div className="movie-year-badge">
          {Year}
        </div>
      </div>
      
      <div className="movie-card-content">
        <h3 className="movie-title">{Title}</h3>
        
        <div className="movie-rating">
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                width="16"
                height="16"
                fill="currentColor"
                style={{
                  color: star <= 4 ? 'var(--color-gold)' : 'rgba(255,255,255,0.2)',
                  marginRight: '2px'
                }}
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="rating-text">8.0/10</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;