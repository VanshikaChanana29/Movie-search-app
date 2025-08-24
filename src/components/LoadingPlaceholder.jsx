import React from 'react';

/**
 * LoadingPlaceholder component for displaying skeleton loading states
 * 
 * @param {Object} props - Component props
 * @param {string} props.type - Type of placeholder ('card', 'detail', 'grid')
 * @param {number} props.count - Number of placeholders to display (for 'card' and 'grid')
 * @param {string} props.className - Additional CSS classes
 */
const LoadingPlaceholder = ({ type = 'card', count = 1, className = '' }) => {
  // Shared pulse animation class
  const pulseClass = 'animate-pulse-slow bg-gray-300 dark:bg-gray-700 rounded';

  // Card placeholder (for movie cards in grid)
  const CardPlaceholder = () => (
    <div className="card overflow-hidden h-[380px] w-full">
      {/* Poster placeholder */}
      <div className="relative h-[320px] w-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
        <div className={`${pulseClass} absolute inset-0`}></div>
        
        {/* Type badge placeholder */}
        <div className="absolute bottom-3 left-3 z-10">
          <div className={`${pulseClass} h-5 w-16 rounded-full`}></div>
        </div>
        
        {/* Year badge placeholder */}
        <div className="absolute top-3 left-3 z-10">
          <div className={`${pulseClass} h-5 w-12 rounded-full`}></div>
        </div>
      </div>
      
      {/* Title placeholder */}
      <div className="p-4">
        <div className={`${pulseClass} h-6 w-3/4 mb-3`}></div>
        
        {/* Rating stars placeholder */}
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={`${pulseClass} h-4 w-4 rounded-full`}></div>
          ))}
        </div>
      </div>
    </div>
  );

  // Detail placeholder (for movie detail page)
  const DetailPlaceholder = () => (
    <div className="w-full">
      {/* Header backdrop placeholder */}
      <div className="relative bg-cinema-dark h-48 md:h-64 overflow-hidden mb-6">
        <div className={`${pulseClass} absolute inset-0 opacity-50`}></div>
        
        {/* Title placeholder */}
        <div className="absolute bottom-6 left-6">
          <div className={`${pulseClass} h-10 w-64 md:w-96`}></div>
        </div>
      </div>
      
      <div className="md:flex">
        {/* Poster placeholder */}
        <div className="md:-mt-32 md:ml-6 md:relative md:z-10 mb-6 md:mb-0">
          <div className={`${pulseClass} h-[400px] w-full md:w-[300px] rounded-lg shadow-xl`}></div>
        </div>
        
        <div className="flex-1 md:p-8">
          {/* Meta info placeholders */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className={`${pulseClass} h-6 w-16`}></div>
            <div className={`${pulseClass} h-6 w-24`}></div>
            <div className={`${pulseClass} h-6 w-12 rounded-md`}></div>
            
            {/* Rating placeholder */}
            <div className="ml-auto">
              <div className={`${pulseClass} h-12 w-12 rounded-full`}></div>
            </div>
          </div>
          
          {/* Genre tags placeholder */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`${pulseClass} h-8 w-20 rounded-full`}></div>
            ))}
          </div>
          
          {/* Plot section placeholder */}
          <div className="mb-8">
            <div className={`${pulseClass} h-7 w-24 mb-4`}></div>
            <div className="space-y-2">
              <div className={`${pulseClass} h-4 w-full`}></div>
              <div className={`${pulseClass} h-4 w-full`}></div>
              <div className={`${pulseClass} h-4 w-3/4`}></div>
              <div className={`${pulseClass} h-4 w-5/6`}></div>
            </div>
          </div>
          
          {/* Cast & Crew placeholders */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className={`${pulseClass} h-5 w-20 mb-2`}></div>
              <div className={`${pulseClass} h-6 w-full`}></div>
            </div>
            <div>
              <div className={`${pulseClass} h-5 w-20 mb-2`}></div>
              <div className={`${pulseClass} h-6 w-full`}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Grid placeholder (for search results grid)
  const GridPlaceholder = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <CardPlaceholder key={index} />
      ))}
    </div>
  );

  // Render the appropriate placeholder based on type
  const renderPlaceholder = () => {
    switch (type) {
      case 'card':
        return Array.from({ length: count }).map((_, index) => (
          <CardPlaceholder key={index} />
        ));
      case 'detail':
        return <DetailPlaceholder />;
      case 'grid':
        return <GridPlaceholder />;
      default:
        return <CardPlaceholder />;
    }
  };

  return (
    <div className={`loading-placeholder ${className}`}>
      {renderPlaceholder()}
    </div>
  );
};

export default LoadingPlaceholder;