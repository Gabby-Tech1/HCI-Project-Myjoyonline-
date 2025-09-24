
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import NewsSection from '@/components/NewsSection';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';

const Opinion: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, _setIsLoading] = useState(false);

  const opinionArticles = [
    {
      id: '1',
      title: 'The Future of Digital Democracy',
      excerpt: 'How technology is reshaping civic engagement and political participation in the modern age.',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=300&fit=crop',
      category: 'Opinion',
      author: 'Dr. Samuel Adjei',
      publishedAt: '2 hours ago',
      readTime: '8 min read'
    },
    {
      id: '2',
      title: 'Economic Recovery: Lessons from the Past',
      excerpt: 'Analyzing historical economic patterns to understand current market dynamics and future trends.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      category: 'Economic Analysis',
      author: 'Prof. Mary Osei',
      publishedAt: '4 hours ago',
      readTime: '10 min read'
    },
    {
      id: '3',
      title: 'Climate Action: A Call for Unity',
      excerpt: 'Why collective action is essential for addressing environmental challenges in our region.',
      image: 'https://images.unsplash.com/photo-1569163139304-de4d58fce4ea?w=400&h=300&fit=crop',
      category: 'Environment',
      author: 'Joseph Nkrumah',
      publishedAt: '1 day ago',
      readTime: '6 min read'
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Opinion</h1>
          <p className="text-gray-600 dark:text-gray-400">Read expert opinions and analysis on current affairs and trending topics.</p>
        </div>
        
        <NewsSection 
          title="Opinion & Analysis" 
          articles={opinionArticles}
          showViewAll={false}
        />
      </main>
      
      <Footer />
    </div>
  );
};

export default Opinion;
