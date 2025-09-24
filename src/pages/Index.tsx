
import React, { useEffect, useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import NewsSection from '@/components/NewsSection';
import StreamingSection from '@/components/StreamingSection';
import ExchangeRatesSection from '@/components/ExchangeRatesSection';
import NewsletterPopup from '@/components/NewsletterPopup';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { useCategoryNews } from '@/services/newsApi';
import { getFallbackPoliticsNews, getFallbackBusinessNews } from '@/services/fallbackData';

const Index: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Fetch politics news
  const { 
    data: apiPoliticsNews, 
    isLoading: isLoadingPolitics 
  } = useCategoryNews('Politics', 4);
  
  // Fetch business news
  const { 
    data: apiBusinessNews, 
    isLoading: isLoadingBusiness 
  } = useCategoryNews('Business', 4);

  // Use API data or fallback to sample data
  const politicsNews = apiPoliticsNews || getFallbackPoliticsNews();
  const businessNews = apiBusinessNews || getFallbackBusinessNews();
  
  // Update loading state based on API requests
  useEffect(() => {
    setIsLoading(isLoadingPolitics || isLoadingBusiness);
  }, [isLoadingPolitics, isLoadingBusiness]);

  // Show newsletter popup after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNewsletter(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Navigation handling is now managed by the API loading states

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <LoadingBar isLoading={isLoading} />
      
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      />
      
      <main>
        <HeroSection />
        
        <NewsSection 
          title="Politics & Governance" 
          articles={politicsNews}
          viewAllRoute="/politics"
        />
        
        <NewsSection 
          title="Business & Economy" 
          articles={businessNews}
          viewAllRoute="/business"
        />
        
        <ExchangeRatesSection />
        
        <StreamingSection />
      </main>
      
      <Footer />
      
      <NewsletterPopup 
        isOpen={showNewsletter}
        onClose={() => setShowNewsletter(false)}
      />
    </div>
  );
};

export default Index;
