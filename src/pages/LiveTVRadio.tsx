
import React, { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoadingBar from '@/components/LoadingBar';
import { Button } from '@/components/ui/button';
import { Play, Radio, Tv, Clock, Pause, Volume2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const LiveTVRadio: React.FC = () => {
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeStream, setActiveStream] = useState<string | null>(null);
  
  // References to media elements
  const tvVideoRef = useRef<HTMLVideoElement>(null);
  const radioAudioRef = useRef<HTMLAudioElement>(null);
  
  // Media state
  const [isTvPlaying, setIsTvPlaying] = useState(false);
  const [isRadioPlaying, setIsRadioPlaying] = useState(false);
  
  // Stream URLs (replace with actual streaming URLs)
  const streamUrls = {
    tv: "https://www.w3schools.com/html/mov_bbb.mp4", // Example - replace with actual TV stream URL
    radio: "https://www.w3schools.com/html/horse.mp3" // Example - replace with actual radio stream URL
  };

  // Function to handle play stream
  const handlePlayStream = (streamType: string) => {
    setActiveStream(streamType);
    setIsLoading(true);
    
    // Pause the other media if playing
    if (streamType === 'tv' && isRadioPlaying && radioAudioRef.current) {
      radioAudioRef.current.pause();
      setIsRadioPlaying(false);
    } else if (streamType === 'radio' && isTvPlaying && tvVideoRef.current) {
      tvVideoRef.current.pause();
      setIsTvPlaying(false);
    }
    
    // Start playing after a short delay
    setTimeout(() => {
      setIsLoading(false);
      
      if (streamType === 'tv' && tvVideoRef.current) {
        tvVideoRef.current.play()
          .then(() => {
            setIsTvPlaying(true);
            toast({
              title: "TV Stream Started",
              description: "You're now watching JoyNews Ghana live."
            });
          })
          .catch(error => {
            console.error("Error playing TV stream:", error);
            toast({
              title: "Playback Error",
              description: "Could not start TV stream. Please try again.",
              variant: "destructive"
            });
          });
      } else if (streamType === 'radio' && radioAudioRef.current) {
        radioAudioRef.current.play()
          .then(() => {
            setIsRadioPlaying(true);
            toast({
              title: "Radio Stream Started",
              description: "You're now listening to Joy FM 99.7 live."
            });
          })
          .catch(error => {
            console.error("Error playing radio stream:", error);
            toast({
              title: "Playback Error",
              description: "Could not start radio stream. Please try again.",
              variant: "destructive"
            });
          });
      }
    }, 1000);
  };
  
  // Toggle TV playback
  const toggleTvPlayback = () => {
    if (!tvVideoRef.current) return;
    
    if (isTvPlaying) {
      tvVideoRef.current.pause();
      setIsTvPlaying(false);
    } else {
      tvVideoRef.current.play()
        .then(() => setIsTvPlaying(true))
        .catch(console.error);
    }
  };
  
  // Toggle radio playback
  const toggleRadioPlayback = () => {
    if (!radioAudioRef.current) return;
    
    if (isRadioPlaying) {
      radioAudioRef.current.pause();
      setIsRadioPlaying(false);
    } else {
      radioAudioRef.current.play()
        .then(() => setIsRadioPlaying(true))
        .catch(console.error);
    }
  };

  // Enhanced schedule data
  const liveShows = [
    {
      id: '1',
      title: 'Sunrise Ghana',
      time: '6:00 AM - 10:00 AM',
      host: 'John Mensah',
      type: 'Radio',
      status: 'Live',
      description: 'Wake up with news, traffic updates, and the latest hits from Ghana and beyond.'
    },
    {
      id: '2',
      title: 'JoyNews Prime',
      time: '8:00 PM - 9:00 PM',
      host: 'Sarah Osei',
      type: 'TV',
      status: 'Coming Up',
      description: 'Comprehensive evening news coverage and analysis of Ghana\'s top stories.'
    },
    {
      id: '3',
      title: 'Sports Talk Ghana',
      time: '7:00 PM - 8:00 PM',
      host: 'Michael Asante',
      type: 'Radio',
      status: 'Live',
      description: 'All the latest sports news, Black Stars updates, and Premier League commentary.'
    },
    {
      id: '4',
      title: 'Business Today',
      time: '2:00 PM - 3:00 PM',
      host: 'Akosua Frimpong',
      type: 'TV',
      status: 'Coming Up',
      description: 'Daily analysis of business news, market trends, and economic developments.'
    },
    {
      id: '5',
      title: 'Afternoon Drive',
      time: '3:00 PM - 6:00 PM',
      host: 'Kofi Boateng',
      type: 'Radio',
      status: 'Coming Up',
      description: 'Keep up with the latest news and enjoy great music during your commute home.'
    },
    {
      id: '6',
      title: 'Ghana Tonight',
      time: '10:00 PM - 11:00 PM',
      host: 'Abena Mensah',
      type: 'TV',
      status: 'Coming Up',
      description: 'Late night talk show featuring interviews with Ghana\'s most interesting personalities.'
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
      
      {/* Hidden video and audio elements to preload streams */}
      <video 
        ref={tvVideoRef}
        src={streamUrls.tv}
        className="hidden"
        preload="metadata"
      />
      <audio 
        ref={radioAudioRef}
        src={streamUrls.radio}
        className="hidden"
        preload="metadata"
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Live TV & Radio</h1>
          <p className="text-gray-600 dark:text-gray-400">Watch live TV and listen to radio broadcasts.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <Tv className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Live TV Stream</h2>
            </div>
            <div className={`aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 ${activeStream === 'tv' ? 'border-2 border-red-600' : ''} relative overflow-hidden`}>
              {activeStream === 'tv' ? (
                <>
                  {isLoading ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
                    </div>
                  ) : (
                    <>
                      <video 
                        ref={tvVideoRef}
                        className="w-full h-full object-contain"
                        src={streamUrls.tv}
                        controls
                        controlsList="nodownload"
                        poster="/src/assets/tv-poster.jpg"
                        onPlay={() => setIsTvPlaying(true)}
                        onPause={() => setIsTvPlaying(false)}
                        onEnded={() => setIsTvPlaying(false)}
                        onError={() => {
                          toast({
                            title: "Error",
                            description: "Failed to load video stream. Please try again.",
                            variant: "destructive"
                          });
                          setIsTvPlaying(false);
                        }}
                      />
                      
                      <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className={`bg-black/70 hover:bg-black text-white border-none ${!isTvPlaying ? 'animate-pulse' : ''}`}
                          onClick={toggleTvPlayback}
                        >
                          {isTvPlaying ? (
                            <Pause className="h-4 w-4 mr-1" />
                          ) : (
                            <Play className="h-4 w-4 mr-1" />
                          )}
                          {isTvPlaying ? 'Pause' : 'Play'}
                        </Button>
                        <span className="text-xs text-white bg-black/70 px-2 py-1 rounded">
                          Live • JoyNews Ghana
                        </span>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Button 
                    className="bg-red-600 hover:bg-red-700"
                    onClick={() => handlePlayStream('tv')}
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Play Live Stream
                  </Button>
                </div>
              )}
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Watch JoyNews Ghana live television broadcast featuring news, talk shows, and special programs covering events across Ghana and the world.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <Radio className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Live Radio Stream</h2>
            </div>
            <div className={`aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 ${activeStream === 'radio' ? 'border-2 border-red-600' : ''} relative overflow-hidden`}>
              {activeStream === 'radio' ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-4">
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
                  ) : (
                    <>
                      <audio
                        ref={radioAudioRef}
                        src={streamUrls.radio}
                        className="w-full mb-4"
                        controls
                        onPlay={() => setIsRadioPlaying(true)}
                        onPause={() => setIsRadioPlaying(false)}
                        onEnded={() => setIsRadioPlaying(false)}
                        onError={() => {
                          toast({
                            title: "Error",
                            description: "Failed to load radio stream. Please try again.",
                            variant: "destructive"
                          });
                          setIsRadioPlaying(false);
                        }}
                      />
                      
                      <div className="w-full flex justify-center mb-3">
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div 
                              key={i}
                              className={`w-3 bg-red-600 rounded-full ${isRadioPlaying ? 'animate-pulse' : ''}`}
                              style={{ 
                                height: `${15 + Math.random() * 20}px`,
                                animationDelay: `${i * 0.1}s`
                              }}
                            ></div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center">
                        <div className="flex items-center space-x-2 mb-2">
                          <Button
                            size="sm"
                            variant={isRadioPlaying ? "outline" : "default"}
                            className={`${isRadioPlaying ? 'border-red-600 text-red-600' : 'bg-red-600'}`}
                            onClick={toggleRadioPlayback}
                          >
                            {isRadioPlaying ? (
                              <Pause className="h-4 w-4 mr-1" />
                            ) : (
                              <Play className="h-4 w-4 mr-1" />
                            )}
                            {isRadioPlaying ? 'Pause' : 'Play'}
                          </Button>
                          
                          <span className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm ${
                            isRadioPlaying ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200' : 
                            'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                          }`}>
                            <Volume2 className="h-3 w-3" />
                            <span>Live</span>
                          </span>
                        </div>
                        
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          Joy FM 99.7 - Live Radio
                        </p>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Button 
                    className="bg-red-600 hover:bg-red-700"
                    onClick={() => handlePlayStream('radio')}
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Listen Live
                  </Button>
                </div>
              )}
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Listen to Joy FM 99.7 with music, news updates from across Ghana, and engaging talk shows featuring your favorite presenters.
            </p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <span className="border-l-4 border-red-600 pl-4">Today's Schedule</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveShows.map((show) => (
              <div 
                key={show.id} 
                className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 ${
                  show.status === 'Live' ? 'border-red-600' : 'border-gray-300 dark:border-gray-700'
                } transition-all duration-300 hover:shadow-2xl`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    show.status === 'Live' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200 animate-pulse' 
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                  }`}>
                    {show.status}
                  </span>
                  <div className="flex items-center text-gray-500 dark:text-gray-400">
                    {show.type === 'TV' ? <Tv className="h-4 w-4" /> : <Radio className="h-4 w-4" />}
                    <span className="ml-1 text-sm">{show.type}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-600 transition-colors">
                  {show.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  {show.description}
                </p>
                
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                  <Clock className="h-4 w-4 mr-1" />
                  {show.time}
                </div>
                
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Hosted by <span className="font-medium">{show.host}</span>
                  </p>
                  
                  {show.status === 'Live' && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                      onClick={() => handlePlayStream(show.type.toLowerCase())}
                    >
                      <Play className="h-3 w-3 mr-1" />
                      Watch Now
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default LiveTVRadio;
