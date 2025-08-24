import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useDebouncedValue from '../hooks/useDebouncedValue';

// Common movie search terms for suggestions
const POPULAR_SEARCHES = [
  'batman',
  'star wars',
  'avengers',
  'harry potter',
  'lord of the rings',
  'james bond',
  'marvel',
  'disney',
  'pixar'
];

/**
 * SearchBar component for searching movies
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onSearch - Function to call when search is triggered
 * @param {boolean} props.isLoading - Whether a search is currently in progress
 * @param {string} props.initialQuery - Initial search query
 */
const SearchBar = ({ onSearch, isLoading = false, initialQuery = '' }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);
  
  // Get query from URL or use initialQuery
  const queryFromUrl = searchParams.get('q') || initialQuery;
  
  // Local state for the input value
  const [inputValue, setInputValue] = useState(queryFromUrl);
  
  // Update input value when URL query changes
  useEffect(() => {
    if (queryFromUrl) {
      setInputValue(queryFromUrl);
    }
  }, [queryFromUrl]);
  
  // State for suggestions
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  
  // Debounced value for the search query
  const debouncedSearchTerm = useDebouncedValue(inputValue, 500);
  
  // Handle input change
  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    // Generate suggestions based on input
    if (value.trim().length > 1) {
      const matchedSuggestions = POPULAR_SEARCHES.filter(term =>
        term.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      
      setSuggestions(matchedSuggestions);
      setShowSuggestions(matchedSuggestions.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (inputValue.trim()) {
      // Update URL with search query
      navigate(`/?q=${encodeURIComponent(inputValue.trim())}`);
      
      // Call onSearch with the current input value
      onSearch(inputValue.trim());
      
      // Hide suggestions
      setShowSuggestions(false);
    }
  };
  
  // Clear the search input and reset everything
  const handleClear = () => {
    setInputValue('');
    inputRef.current?.focus();
    
    // Navigate to home without query
    navigate('/');
    
    // Call onSearch with empty string to clear results
    onSearch('');
    
    // Hide suggestions
    setShowSuggestions(false);
    
    // Force a reload of the home page to reset all state
    window.location.href = '/';
  };
  
  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    
    // Update URL with search query
    navigate(`/?q=${encodeURIComponent(suggestion)}`);
    
    // Call onSearch with the suggestion
    onSearch(suggestion);
    
    // Hide suggestions
    setShowSuggestions(false);
  };
  
  // Focus the input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  
  // Trigger search when debounced value changes
  useEffect(() => {
    if (debouncedSearchTerm.trim() && debouncedSearchTerm !== queryFromUrl) {
      // Update URL with search query
      navigate(`/?q=${encodeURIComponent(debouncedSearchTerm.trim())}`);
      
      // Call onSearch with the debounced value
      onSearch(debouncedSearchTerm.trim());
    }
  }, [debouncedSearchTerm, onSearch, navigate, queryFromUrl]);
  
  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target) &&
          inputRef.current && !inputRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  return (
    <div className="search-container">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          {/* Search input */}
          <input
            ref={inputRef}
            type="search"
            id="movie-search"
            className="search-input"
            placeholder="Search for movies, TV shows, and more..."
            value={inputValue}
            onChange={handleChange}
            disabled={isLoading}
            aria-label="Search for movies"
            onFocus={() => inputValue.trim().length > 1 && suggestions.length > 0 && setShowSuggestions(true)}
          />
          
          {/* Search icon */}
          <div className="search-icon">
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          
          {/* Clear button */}
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="clear-button"
              aria-label="Clear search"
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
          
          {/* Search button */}
          <button
            type="submit"
            className="search-button"
            disabled={isLoading || !inputValue.trim()}
          >
            {isLoading ? (
              <div className="loading-spinner"></div>
            ) : (
              <>
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span>Search</span>
              </>
            )}
          </button>
          
          {/* Suggestions dropdown */}
          {showSuggestions && (
            <div
              ref={suggestionsRef}
              className="suggestions-container"
            >
              <ul>
                {suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <svg
                      className="suggestion-icon"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <span className="suggestion-text">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default SearchBar;