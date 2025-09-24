
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { useCategoryNews } from '@/services/newsApi';
import { getFallbackEntertainmentNews } from '@/services/fallbackData';

const Entertainment: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Fetch entertainment news from API with fallback
  const { 
    data: entertainmentNews = getFallbackEntertainmentNews(), 
    isLoading,
    isError: isErrorNews 
  } = useCategoryNews('entertainment');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <LoadingBar isLoading={isLoading} />
      
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Entertainment</h1>
          <p className="text-gray-600 dark:text-gray-400">Discover the latest in movies, music, arts, and cultural events from Ghana and beyond.</p>
        </div>
        
        {isErrorNews ? (
          <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 mb-6">
            <p>There was an error loading entertainment news. Please try again later.</p>
          </div>
        ) : (
          <NewsSection 
            title="Entertainment News" 
            articles={entertainmentNews}
            showViewAll={false}
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Entertainment;
