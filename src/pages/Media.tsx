
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { Button } from '@/components/ui/button';
import { Play, Image, Video } from 'lucide-react';

const Media: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, _setIsLoading] = useState(false);

  const mediaItems = [
    {
      id: '1',
      title: 'Presidential Address Highlights',
      type: 'Video',
      duration: '5:30',
      thumbnail: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&h=300&fit=crop',
      publishedAt: '2 hours ago'
    },
    {
      id: '2',
      title: 'Economic Summit Photo Gallery',
      type: 'Gallery',
      count: '25 photos',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      publishedAt: '1 day ago'
    },
    {
      id: '3',
      title: 'Sports Championship Final',
      type: 'Video',
      duration: '15:45',
      thumbnail: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop',
      publishedAt: '3 days ago'
    },
    {
      id: '4',
      title: 'Cultural Festival Coverage',
      type: 'Gallery',
      count: '40 photos',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
      publishedAt: '1 week ago'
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Media Gallery</h1>
          <p className="text-gray-600 dark:text-gray-400">Browse our collection of videos, photos, and multimedia content.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mediaItems.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <div className="relative">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 right-3">
                  <span className="bg-black bg-opacity-70 text-white px-2 py-1 text-xs rounded">
                    {item.type === 'Video' ? item.duration : item.count}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black bg-opacity-50">
                  <Button variant="outline" className="bg-white hover:bg-gray-100">
                    {item.type === 'Video' ? (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Play
                      </>
                    ) : (
                      <>
                        <Image className="h-4 w-4 mr-2" />
                        View Gallery
                      </>
                    )}
                  </Button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center mb-2">
                  {item.type === 'Video' ? (
                    <Video className="h-4 w-4 text-red-600 mr-2" />
                  ) : (
                    <Image className="h-4 w-4 text-red-600 mr-2" />
                  )}
                  <span className="text-sm text-gray-500 dark:text-gray-400">{item.type}</span>
                </div>
                
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.publishedAt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Media;
