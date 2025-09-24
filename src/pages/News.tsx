
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { useGhanaHeadlines } from '@/services/newsApi';
import { getFallbackHeadlines } from '@/services/fallbackData';

const News: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Fetch top headlines from Ghana
  const { 
    data: apiNews, 
    isLoading: isLoadingNews,
    isError: isErrorNews 
  } = useGhanaHeadlines();
  
  // Use API data or fallback to static data
  const allNews = apiNews || getFallbackHeadlines();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Update the loading state based on the API request
  useEffect(() => {
    setIsLoading(isLoadingNews);
  }, [isLoadingNews]);

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <LoadingBar isLoading={isLoading} />
      
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Latest News</h1>
          <p className="text-gray-600 dark:text-gray-400">Stay informed with the latest breaking news and updates from Ghana.</p>
        </div>
        
        {isErrorNews ? (
          <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 mb-6">
            <p>There was an error loading the latest news. Please try again later.</p>
          </div>
        ) : (
          <NewsSection 
            title="All News" 
            articles={allNews}
            showViewAll={false}
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default News;
