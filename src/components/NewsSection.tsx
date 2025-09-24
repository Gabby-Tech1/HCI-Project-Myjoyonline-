
import React from 'react';
import { Clock, User, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
}

interface NewsSectionProps {
  title: string;
  articles: NewsArticle[];
  showViewAll?: boolean;
  viewAllRoute?: string;
}

const NewsSection: React.FC<NewsSectionProps> = ({ title, articles, showViewAll = true, viewAllRoute }) => {
  const navigate = useNavigate();

  const handleViewAll = () => {
    if (viewAllRoute) {
      navigate(viewAllRoute);
    }
  };

  const handleArticleClick = (article: NewsArticle) => {
    navigate(`/article/${article.id}`, { state: { article } });
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <span className="border-l-4 border-red-600 pl-4">{title}</span>
        </h2>
        
        {showViewAll && viewAllRoute && (
          <Button
            variant="outline"
            className="group hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-200"
            onClick={handleViewAll}
          >
            View All
            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {articles.map((article) => (
          <article
            key={article.id}
            className="group cursor-pointer bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
            onClick={() => handleArticleClick(article)}
          >
            <div className="relative overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-red-600 text-white px-3 py-1 text-xs font-semibold rounded-full">
                  {article.category}
                </span>
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white leading-tight mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
                {article.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {article.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <User className="h-3 w-3" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{article.publishedAt}</span>
                  </div>
                </div>
                <span className="text-red-600 font-medium">{article.readTime}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
