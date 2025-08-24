import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import SearchPage from './pages/SearchPage';
import MovieDetailPage from './pages/MovieDetailPage';
import NotFoundPage from './pages/NotFoundPage';

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  return (
    <header style={{
      backgroundColor: 'var(--color-dark)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
    }}>
      <div style={{
        maxWidth: '80rem',
        margin: '0 auto',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textDecoration: 'none'
        }}>
          <svg
            style={{
              width: '2rem',
              height: '2rem',
              color: 'var(--color-accent)'
            }}
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zm1-4V5h-1v2h1zM5 5v2H4V5h1zm0 4H4v2h1V9zm-1 4h1v2H4v-2z" clipRule="evenodd" />
          </svg>
          <span style={{
            fontSize: '1.5rem',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: '700',
            color: 'white'
          }}>MovieFlix</span>
        </Link>
        
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <Link
            to="/"
            style={{
              fontSize: '1.125rem',
              fontWeight: '500',
              color: isHome ? 'var(--color-accent)' : 'rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
            onMouseOver={(e) => !isHome && (e.currentTarget.style.color = 'white')}
            onMouseOut={(e) => !isHome && (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)')}
          >
            Home
          </Link>
          <Link
            to="/?favorites=true"
            style={{
              fontSize: '1.125rem',
              fontWeight: '500',
              color: 'rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
          >
            Favorites
          </Link>
        </nav>
      </div>
    </header>
  );
};

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'var(--color-dark)',
      color: 'var(--color-text)'
    }}>
      <Header />
      
      <main style={{ flexGrow: 1 }}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/movie/:id" element={<MovieDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ErrorBoundary>
      </main>
      
      <footer style={{
        backgroundColor: 'var(--color-dark)',
        padding: '1rem 0',
        textAlign: 'center',
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: '0.875rem'
      }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <p>© {new Date().getFullYear()} MovieFlix. Powered by OMDB API.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
