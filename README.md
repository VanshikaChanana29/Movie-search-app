# Movie Search App

A React-based Single Page Application for searching and exploring movies using the OMDB API.

## Features

- **Search Interface with Debounce**: Search for movies with a 500ms debounce to reduce API calls
- **Responsive Movie Grid**: Display search results in a responsive grid layout
- **Infinite Scroll**: Load more results as you scroll down
- **Detailed Movie View**: View comprehensive details about each movie
- **Favorites**: Save your favorite movies locally
- **Loading States**: Skeleton placeholders during loading
- **Error Handling**: Friendly error messages and retry options
- **Keyboard Navigation**: Use keyboard shortcuts for improved accessibility
- **Mobile-First Design**: Fully responsive across all device sizes

## Tech Stack

- **React 18+**: Modern React with functional components and hooks
- **React Router v6+**: For client-side routing
- **Tailwind CSS**: For styling and responsive design
- **Vite**: Fast build tool and development server

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- OMDB API Key (get one at [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx))

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd movie-search-app
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Create a `.env` file in the root directory and add your OMDB API key:
   ```
   VITE_OMDB_API_KEY=your_omdb_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
# or
yarn build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
  components/           # Reusable UI components
    SearchBar.jsx       # Search input with debounce
    MovieCard.jsx       # Card component for movie results
    MovieGrid.jsx       # Grid layout for search results
    LoadingPlaceholder.jsx # Skeleton loading states
    ErrorBoundary.jsx   # Error handling component
  pages/                # Page components
    SearchPage.jsx      # Main search page
    MovieDetailPage.jsx # Detailed movie information
    NotFoundPage.jsx    # 404 page
  hooks/                # Custom React hooks
    useDebouncedValue.js # Debounce hook for search
    useInfiniteScroll.js # Infinite scrolling functionality
    useLocalStorage.js   # Local storage for favorites
    useQueryCache.js     # Cache for API responses
  lib/                  # Utilities and services
    omdb.js             # OMDB API client
  App.jsx               # Main app component with routing
  main.jsx              # Entry point
```

## Custom Hooks

- **useDebouncedValue**: Delays the update of a value to reduce frequent changes
- **useInfiniteScroll**: Implements infinite scrolling using Intersection Observer
- **useLocalStorage**: Persists data in localStorage with React state integration
- **useQueryCache**: Simple caching mechanism for API responses

## API Client

The application uses the OMDB API for movie data:
- Search endpoint: `/?apikey=<KEY>&s=<query>&page=<n>&type=<type?>&y=<year?>`
- Detail endpoint: `/?apikey=<KEY>&i=<imdbID>&plot=full`

## Design Decisions

- **Debounced Search**: Implemented to reduce unnecessary API calls while typing
- **Infinite Scroll**: Provides a better user experience than pagination for browsing results
- **Skeleton Loading**: Improves perceived performance during data fetching
- **Error Boundary**: Class-based component to catch and handle errors gracefully
- **Responsive Design**: Mobile-first approach with Tailwind CSS for consistent experience across devices
- **Favorites Feature**: Uses localStorage for persistence without requiring backend
- **Query Caching**: Reduces redundant API calls and improves performance

## Known Limitations

- OMDB API has a rate limit for free accounts
- Search results are limited to what the OMDB API provides
- Favorites are stored locally and not synced across devices
- No user authentication or server-side persistence

## Future Improvements

- Add more advanced filtering options
- Implement user accounts for syncing favorites
- Add movie recommendations based on viewing history
- Improve accessibility features
- Add unit and integration tests

## License

This project is licensed under the MIT License - see the LICENSE file for details.
