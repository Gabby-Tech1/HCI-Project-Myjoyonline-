
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Facebook, Twitter, Linkedin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { Button } from '@/components/ui/button';
// import { useSearchNews } from '@/services/newsApi';

const ArticleDetail: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, _setIsLoading] = useState(false);
  // const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get article from location state (passed when navigating from news lists)
  const article = location.state?.article;
  
  // If we have an article ID but no article data (e.g., direct URL access),
  // we could fetch it using the useSearchNews hook
  // This is commented out for now since we need the API key to be set up first
  /*
  const { 
    data: searchResults,
    isLoading: isLoadingArticle,
    isError: isErrorArticle
  } = useSearchNews(id || '', 1);
  
  // Use the first article from search results if available
  const fetchedArticle = searchResults && searchResults.length > 0 ? searchResults[0] : null;
  const displayArticle = article || fetchedArticle;
  
  // Update loading state based on API request
  useEffect(() => {
    setIsLoading(isLoadingArticle);
  }, [isLoadingArticle]);
  */

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Article not found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The article you're looking for might have been removed or is temporarily unavailable.
          </p>
          <Button onClick={() => navigate('/')}>Go back to homepage</Button>
        </div>
      </div>
    );
  }

  const fullContent = `${article.excerpt} 

This is a comprehensive news article from MyJoyOnline.com covering the latest developments in ${article.category.toLowerCase()}. 

Our reporters have been following this story closely, providing in-depth analysis and expert commentary on the situation. The story continues to develop as we speak, with new information emerging that could significantly impact the outcome.

Key stakeholders have been reached for comment, and we will continue to update this story as more information becomes available. The implications of these developments extend beyond the immediate situation, potentially affecting broader policy decisions and community interests.

For the latest updates on this story and other breaking news, stay tuned to MyJoyOnline.com and follow our live coverage across all platforms including our streaming service and podcast discussions.

This story was reported by ${article.author} and is part of our ongoing coverage of ${article.category.toLowerCase()} news. For more stories like this, visit our ${article.category.toLowerCase()} section.`;

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <LoadingBar isLoading={isLoading} />
      
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      />
      
      <main className="container mx-auto px-4 py-8">
        <Button
          variant="outline"
          className="mb-6 hover:bg-red-600 hover:text-white hover:border-red-600"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <article className="max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="bg-red-600 text-white px-4 py-2 text-sm font-semibold rounded-full">
              {article.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-6 text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span className="font-medium">{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{article.publishedAt}</span>
              </div>
              <span className="text-red-600 font-medium">{article.readTime}</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">Share:</span>
              <Button variant="outline" size="sm">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mb-8">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            {fullContent.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </main>
      
      <Footer />
    </div>
  );
};

export default ArticleDetail;
