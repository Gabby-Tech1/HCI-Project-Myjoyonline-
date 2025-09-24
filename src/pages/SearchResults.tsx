
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { useSearchNews } from '@/services/newsApi';
import { getFallbackHeadlines } from '@/services/fallbackData';

const SearchResults: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  // Use the search API to get results
  const { 
    data: apiSearchResults, 
    isLoading: isLoadingSearch,
    isError: isErrorSearch 
  } = useSearchNews(query, 10);
  
  // Use API results or fallback to static data filtered by the search query
  const searchResults = apiSearchResults || getFallbackHeadlines().filter(article => 
    article.title.toLowerCase().includes(query.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
    article.category.toLowerCase().includes(query.toLowerCase())
  );
  
  // Update loading state based on API request
  useEffect(() => {
    setIsLoading(isLoadingSearch);
  }, [isLoadingSearch]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <LoadingBar isLoading={isLoading} />
      
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Search Results
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {query ? `Results for "${query}" (${searchResults.length} found)` : 'Enter a search term to find articles'}
          </p>
        </div>
        
        {isErrorSearch ? (
          <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 mb-6">
            <p>There was an error processing your search request. Please try again later.</p>
          </div>
        ) : searchResults.length > 0 ? (
          <NewsSection 
            title={`Search Results for "${query}"`}
            articles={searchResults}
            showViewAll={false}
          />
        ) : query ? (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              No results found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try searching with different keywords or check your spelling.
            </p>
          </div>
        ) : null}
      </main>
      
      <Footer />
    </div>
  );
};

export default SearchResults;
