import React from 'react';
import { Link } from 'react-router-dom';

/**
 * NotFoundPage component for 404 errors
 */
const NotFoundPage = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--color-dark)',
      padding: '0 1rem'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '32rem' }}>
        <div style={{ position: 'relative' }}>
          <h1 style={{
            fontSize: '9rem',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '800',
            color: 'var(--color-primary)',
            opacity: '0.9'
          }}>404</h1>
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg
              style={{
                width: '8rem',
                height: '8rem',
                color: 'var(--color-accent)',
                opacity: '0.2'
              }}
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zm1-4V5h-1v2h1zM5 5v2H4V5h1zm0 4H4v2h1V9zm-1 4h1v2H4v-2z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        
        <div style={{ marginTop: '1.5rem', marginBottom: '2.5rem' }}>
          <h2 style={{
            fontSize: '2.25rem',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            color: 'var(--color-text)',
            marginBottom: '0.75rem'
          }}>
            Scene Not Found
          </h2>
          <p style={{
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '1.125rem'
          }}>
            The movie you're looking for isn't in our database or has been moved.
          </p>
        </div>
        
        <Link
          to="/"
          className="btn btn-accent"
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1.125rem',
            fontWeight: '500',
            display: 'inline-flex',
            alignItems: 'center'
          }}
        >
          <svg
            style={{
              width: '1.25rem',
              height: '1.25rem',
              marginRight: '0.5rem'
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
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          Back to Home
        </Link>
        
        <div style={{
          marginTop: '4rem',
          color: 'rgba(255, 255, 255, 0.6)',
          padding: '1.5rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '0.75rem',
          backgroundColor: 'var(--color-card)'
        }}>
          <h3 style={{
            fontWeight: '500',
            color: 'var(--color-text)',
            marginBottom: '0.5rem'
          }}>Popular Searches</h3>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.5rem',
            marginTop: '0.75rem'
          }}>
            {['batman', 'star wars', 'avengers', 'harry potter'].map(term => (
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
      </div>
    </div>
  );
};

export default NotFoundPage;