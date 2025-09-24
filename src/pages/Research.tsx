
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';

const Research: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, _setIsLoading] = useState(false);

  const researchArticles = [
    {
      id: '1',
      title: 'Healthcare Innovation in Rural Communities',
      excerpt: 'Comprehensive study on telemedicine adoption and its impact on healthcare accessibility.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
      category: 'Healthcare Research',
      author: 'Dr. Regina Amponsah',
      publishedAt: '1 day ago',
      readTime: '12 min read'
    },
    {
      id: '2',
      title: 'Educational Technology: Bridging the Digital Divide',
      excerpt: 'Research findings on the effectiveness of digital learning platforms in diverse educational settings.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
      category: 'Education Research',
      author: 'Prof. Kwaku Mensah',
      publishedAt: '2 days ago',
      readTime: '15 min read'
    },
    {
      id: '3',
      title: 'Sustainable Agriculture Practices Study',
      excerpt: 'Long-term analysis of climate-resilient farming techniques and their economic impact.',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop',
      category: 'Agricultural Research',
      author: 'Dr. Abena Gyamfi',
      publishedAt: '3 days ago',
      readTime: '10 min read'
    }
  ];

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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Research</h1>
          <p className="text-gray-600 dark:text-gray-400">In-depth research articles and academic studies on various topics.</p>
        </div>
        
        <NewsSection 
          title="Research & Studies" 
          articles={researchArticles}
          showViewAll={false}
        />
      </main>
      
      <Footer />
    </div>
  );
};

export default Research;
