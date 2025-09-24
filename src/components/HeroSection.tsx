
import React, { useState, useEffect } from 'react';
import { Clock, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface NewsStory {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  publishedAt: string;
  isBreaking?: boolean;
}

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const navigate = useNavigate();

  const handleStoryClick = (story: NewsStory) => {
    navigate(`/article/${story.id}`, { state: { article: story } });
  };

  const featuredStories: NewsStory[] = [
    {
      id: '1',
      title: 'Major Economic Reforms Announced by Government to Boost Growth',
      excerpt: 'President announces comprehensive economic package aimed at revitalizing key sectors and creating employment opportunities for youth across the country.',
      image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800&h=600&fit=crop',
      category: 'Politics',
      author: 'John Mensah',
      publishedAt: '2 hours ago',
      isBreaking: true
    },
    {
      id: '2',
      title: 'Technology Sector Shows Remarkable Growth in Q2',
      excerpt: 'Local tech companies report unprecedented growth with new investments and innovations driving the digital transformation across various industries.',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
      category: 'Business',
      author: 'Sarah Osei',
      publishedAt: '4 hours ago'
    },
    {
      id: '3',
      title: 'New Educational Initiative Launched in Northern Region',
      excerpt: 'Government partners with international organizations to establish modern learning centers that will benefit thousands of students in underserved communities.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      category: 'Education',
      author: 'Kwame Asante',
      publishedAt: '6 hours ago'
    },
    {
      id: '4',
      title: 'Healthcare System Receives Major Digital Upgrade',
      excerpt: 'National healthcare digitization project launches in major hospitals, promising improved patient care and streamlined medical services.',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop',
      category: 'Health',
      author: 'Dr. Ama Adjei',
      publishedAt: '8 hours ago'
    }
  ];

  const sideBars: NewsStory[] = [
    {
      id: '5',
      title: 'Local Startup Secures $2M Investment',
      excerpt: 'Fintech company attracts major funding...',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop',
      category: 'Technology',
      author: 'Emmanuel Tetteh',
      publishedAt: '1 hour ago'
    },
    {
      id: '6',
      title: 'Climate Change Summit Begins Tomorrow',
      excerpt: 'Regional leaders gather to discuss environmental policies...',
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=300&fit=crop',
      category: 'Environment',
      author: 'Rebecca Nkrumah',
      publishedAt: '3 hours ago'
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredStories.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, featuredStories.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredStories.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredStories.length) % featuredStories.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const currentStory = featuredStories[currentSlide];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Hero Slider */}
        <div className="lg:col-span-2 relative">
          <div 
            className="relative group cursor-pointer hover:scale-[1.02] transition-all duration-300 bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            onClick={() => handleStoryClick(currentStory)}
          >
            {currentStory.isBreaking && (
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-red-600 text-white px-3 py-1 text-xs font-bold rounded-full animate-pulse">
                  BREAKING
                </span>
              </div>
            )}
            
            {/* Navigation Arrows */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            
            <div className="relative h-96 overflow-hidden">
              <img
                src={currentStory.image}
                alt={currentStory.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex items-center space-x-4 mb-3">
                <span className="bg-red-600 px-3 py-1 text-xs font-semibold rounded-full">
                  {currentStory.category}
                </span>
                <div className="flex items-center space-x-2 text-sm opacity-90">
                  <User className="h-3 w-3" />
                  <span>{currentStory.author}</span>
                  <Clock className="h-3 w-3 ml-2" />
                  <span>{currentStory.publishedAt}</span>
                </div>
              </div>
              
              <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
                {currentStory.title}
              </h1>
              
              <p className="text-gray-200 text-lg leading-relaxed">
                {currentStory.excerpt}
              </p>
            </div>
          </div>
          
          {/* Slide Indicators */}
          <div className="flex justify-center space-x-2 mt-4">
            {featuredStories.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-red-600 scale-110'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Sidebar Stories */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white border-b-2 border-red-600 pb-2">
              Top Stories
            </h2>
            
            <div className="space-y-4">
              {sideBars.map((story) => (
                <article
                  key={story.id}
                  className="group cursor-pointer bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                  onClick={() => handleStoryClick(story)}
                >
                  <div className="flex space-x-4 p-4">
                    <div className="flex-shrink-0">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-20 h-20 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs font-semibold text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">
                          {story.category}
                        </span>
                      </div>
                      
                      <h3 className="font-semibold text-gray-900 dark:text-white leading-tight mb-2 group-hover:text-red-600 transition-colors">
                        {story.title}
                      </h3>
                      
                      <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>{story.author}</span>
                        <span>•</span>
                        <span>{story.publishedAt}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
