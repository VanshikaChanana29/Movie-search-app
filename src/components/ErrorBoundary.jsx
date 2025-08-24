import React, { Component } from 'react';

/**
 * ErrorBoundary component to catch JavaScript errors in child components
 * This is a class component because error boundaries must use class components
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  // This lifecycle method is called when a child component throws an error
  static getDerivedStateFromError() {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  // This lifecycle method is called when a child component throws an error
  componentDidCatch(error, errorInfo) {
    // Log the error to the console
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
    
    // Update state with error details
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  // Reset the error state to allow recovery
  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
  };

  render() {
    // If there's an error, render the fallback UI
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-cinema-dark p-4">
          <div className="card p-8 max-w-md w-full">
            <div className="text-center">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-24 h-24 text-cinema-accent opacity-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zm1-4V5h-1v2h1zM5 5v2H4V5h1zm0 4H4v2h1V9zm-1 4h1v2H4v-2z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="relative z-10">
                  <div className="text-cinema-accent text-5xl mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-3">
                Something Went Wrong
              </h1>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                We're sorry, but there was an error loading this page.
              </p>
              
              {/* Error details (only in development) */}
              {import.meta.env.DEV && (
                <div className="mb-8 text-left bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700 overflow-auto max-h-60 text-sm">
                  <h3 className="text-cinema-accent font-medium mb-2">Error Details</h3>
                  <p className="font-mono text-red-600 dark:text-red-400 mb-3">
                    {this.state.error && this.state.error.toString()}
                  </p>
                  {this.state.errorInfo && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-primary-600 dark:text-primary-400 font-medium">
                        Component Stack
                      </summary>
                      <div className="mt-3 p-3 bg-gray-100 dark:bg-gray-900 rounded-md">
                        <p className="font-mono text-xs whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                          {this.state.errorInfo.componentStack}
                        </p>
                      </div>
                    </details>
                  )}
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={this.handleReset}
                  className="btn btn-accent py-3 px-6"
                >
                  Try Again
                </button>
                
                <button
                  onClick={() => window.location.href = '/'}
                  className="btn btn-secondary py-3 px-6"
                >
                  Go Home
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // If there's no error, render the children
    return this.props.children;
  }
}

export default ErrorBoundary;