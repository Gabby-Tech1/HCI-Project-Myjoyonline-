
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { useCategoryNews } from '@/services/newsApi';
import { getFallbackSportsNews } from '@/services/fallbackData';

const Sports: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch sports news from the API
  const { 
    data: apiSportsNews, 
    isLoading: isLoadingNews,
    isError: isErrorNews 
  } = useCategoryNews('Sports', 10);
  
  // Use API data or fallback to static data
  const sportsNews = apiSportsNews || getFallbackSportsNews();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);
  
  // Update loading state based on API request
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Sports</h1>
          <p className="text-gray-600 dark:text-gray-400">Follow all the sports action, scores, and athletic achievements from Ghana and beyond.</p>
        </div>
        
        {isErrorNews ? (
          <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 mb-6">
            <p>There was an error loading sports news. Please try again later.</p>
          </div>
        ) : (
          <NewsSection 
            title="Sports Headlines" 
            articles={sportsNews}
            showViewAll={false}
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Sports;
