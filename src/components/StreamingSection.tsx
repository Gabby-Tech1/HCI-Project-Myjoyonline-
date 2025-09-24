
import React, { useState, useRef } from 'react';
import { Play, Radio, Calendar, Users, Pause, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const StreamingSection: React.FC = () => {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // State for streaming content
  const [activeStreamId, setActiveStreamId] = useState<string | null>(null);
  const [activePodcastId, setActivePodcastId] = useState<string | null>(null);
  const [showStreamDialog, setShowStreamDialog] = useState(false);
  const [showPodcastDialog, setShowPodcastDialog] = useState(false);
  const [currentContent, setCurrentContent] = useState<{ title: string; type: string } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleStreamAction = (stream: Stream) => {
    if (stream.isLive) {
      setActiveStreamId(stream.id);
      setCurrentContent({ title: stream.title, type: 'stream' });
      setShowStreamDialog(true);
      
      // Reset podcast if playing
      if (activePodcastId) {
        setActivePodcastId(null);
        setShowPodcastDialog(false);
        if (audioRef.current) {
          audioRef.current.pause();
        }
      }
      
      toast({
        title: "Starting Stream",
        description: `Loading ${stream.title}...`,
      });
      
      // Auto-play after a short delay
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(err => {
            console.error("Error playing video:", err);
            toast({
              title: "Playback Error",
              description: "Failed to start playback. Please try again.",
              variant: "destructive"
            });
          });
        }
      }, 500);
    } else {
      toast({
        title: "Reminder Set",
        description: `You'll be notified when ${stream.title} goes live`,
      });
    }
  };

  const handlePodcastPlay = (podcast: Podcast) => {
    setActivePodcastId(podcast.id);
    setCurrentContent({ title: podcast.title, type: 'podcast' });
    setShowPodcastDialog(true);
    
    // Reset video stream if playing
    if (activeStreamId) {
      setActiveStreamId(null);
      setShowStreamDialog(false);
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
    
    toast({
      title: "Starting Podcast",
      description: `Loading ${podcast.title} - ${podcast.episode}...`,
    });
    
    // Auto-play after a short delay
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => {
          console.error("Error playing audio:", err);
          toast({
            title: "Playback Error",
            description: "Failed to start playback. Please try again.",
            variant: "destructive"
          });
        });
      }
    }, 500);
  };
  
  const togglePlayback = () => {
    if (currentContent?.type === 'stream' && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else if (currentContent?.type === 'podcast' && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const closeMedia = () => {
    if (currentContent?.type === 'stream') {
      setShowStreamDialog(false);
      setActiveStreamId(null);
      if (videoRef.current) {
        videoRef.current.pause();
      }
    } else if (currentContent?.type === 'podcast') {
      setShowPodcastDialog(false);
      setActivePodcastId(null);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
    setIsPlaying(false);
    setCurrentContent(null);
  };
  const liveStreams = [
    {
      id: '1',
      title: 'Joy News Prime Time',
      description: 'Live coverage of breaking news and current affairs from across Ghana',
      thumbnail: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop',
      isLive: true,
      viewers: '12.5K',
      startTime: 'Live Now'
    },
    {
      id: '2',
      title: 'Morning Show',
      description: 'Start your day with the latest news and discussions on issues affecting Ghana',
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
      isLive: false,
      viewers: '8.2K',
      startTime: '6:00 AM Tomorrow'
    },
    {
      id: '3',
      title: 'Ghana Business Weekly',
      description: 'In-depth analysis of business trends and economic developments in Ghana',
      thumbnail: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=400&h=300&fit=crop',
      isLive: true,
      viewers: '5.7K',
      startTime: 'Live Now'
    },
    {
      id: '4',
      title: 'Sports Tonight',
      description: 'Coverage of local and international sports with focus on Ghanaian athletes',
      thumbnail: 'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=400&h=300&fit=crop',
      isLive: false,
      viewers: '7.3K',
      startTime: '8:00 PM Today'
    }
  ];

  // Define proper types for streams and podcasts
  interface Stream {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    isLive: boolean;
    viewers: string;
    startTime: string;
  }
  
  interface Podcast {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    duration: string;
    episode: string;
    publishedAt: string;
  }
  
  const podcasts: Podcast[] = [
    {
      id: '1',
      title: 'The Newsroom',
      description: 'Behind the scenes of Ghana\'s biggest news stories with exclusive interviews',
      thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=300&fit=crop',
      duration: '45 min',
      episode: 'Episode 24',
      publishedAt: '2 days ago'
    },
    {
      id: '2',
      title: 'Politics Decoded',
      description: 'Breaking down complex Ghanaian political issues for everyday understanding',
      thumbnail: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=300&fit=crop',
      duration: '32 min',
      episode: 'Episode 18',
      publishedAt: '5 days ago'
    },
    {
      id: '3',
      title: 'Business Insights',
      description: 'Weekly analysis of Ghana\'s business and economic landscape with expert guests',
      thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop',
      duration: '28 min',
      episode: 'Episode 12',
      publishedAt: '1 week ago'
    },
    {
      id: '4',
      title: 'Accra After Dark',
      description: 'Exploring Ghana\'s vibrant nightlife, music, and entertainment scene',
      thumbnail: 'https://images.unsplash.com/photo-1516329901642-8ea08fab683d?w=400&h=300&fit=crop',
      duration: '35 min',
      episode: 'Episode 8',
      publishedAt: '3 days ago'
    },
    {
      id: '5',
      title: 'Tech Talk Ghana',
      description: 'Discussions on technology innovations and digital transformation in Ghana',
      thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop',
      duration: '40 min',
      episode: 'Episode 15',
      publishedAt: '4 days ago'
    }
  ];

  return (
    <section className="container mx-auto px-4 py-8">
      {/* Dialog for video streaming */}
      <Dialog open={showStreamDialog} onOpenChange={(open) => {
        setShowStreamDialog(open);
        if (!open) closeMedia();
      }}>
        <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden bg-gray-900 text-white">
          <DialogHeader className="p-4 bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 right-0 z-10">
            <DialogTitle className="text-white flex items-center justify-between">
              <span className="flex items-center">
                {activeStreamId && liveStreams.find(s => s.id === activeStreamId)?.isLive && (
                  <span className="bg-red-600 h-2 w-2 rounded-full animate-pulse mr-2"></span>
                )}
                {currentContent?.title}
              </span>
              <Button variant="ghost" size="sm" onClick={closeMedia} className="text-white hover:bg-white/20">
                <X className="h-5 w-5" />
              </Button>
            </DialogTitle>
          </DialogHeader>
          <video 
            ref={videoRef}
            className="w-full aspect-video"
            controls
            controlsList="nodownload"
            src="https://www.w3schools.com/html/mov_bbb.mp4" // Example video URL
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              toast({
                title: "Stream Ended",
                description: "The live stream has ended or is temporarily unavailable."
              });
            }}
            onError={() => {
              setIsPlaying(false);
              toast({
                title: "Error",
                description: "Failed to load video stream. Please try again.",
                variant: "destructive"
              });
            }}
          />
          <div className="p-4 flex items-center justify-between bg-black/90">
            <Button 
              onClick={togglePlayback}
              variant="outline"
              className="bg-transparent border-white/30 text-white hover:bg-white/20"
            >
              {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
            
            <div className="flex items-center space-x-2">
              {activeStreamId && liveStreams.find(s => s.id === activeStreamId)?.isLive && (
                <span className="bg-red-600 text-white px-2 py-1 text-xs font-bold rounded-full flex items-center animate-pulse">
                  <Radio className="h-3 w-3 mr-1" />
                  LIVE
                </span>
              )}
              <span className="text-white/70 text-sm">JoyNews Ghana</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Dialog for podcast audio */}
      <Dialog open={showPodcastDialog} onOpenChange={(open) => {
        setShowPodcastDialog(open);
        if (!open) closeMedia();
      }}>
        <DialogContent className="sm:max-w-[500px] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{currentContent?.title}</span>
              <Button variant="ghost" size="sm" onClick={closeMedia}>
                <X className="h-5 w-5" />
              </Button>
            </DialogTitle>
            <DialogDescription>
              {activePodcastId && podcasts.find(p => p.id === activePodcastId)?.episode}
            </DialogDescription>
          </DialogHeader>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md">
            <div className="mb-4">
              {activePodcastId && (
                <img 
                  src={podcasts.find(p => p.id === activePodcastId)?.thumbnail} 
                  alt={currentContent?.title || "Podcast"} 
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
              )}
            </div>
            <audio
              ref={audioRef}
              className="w-full mb-4"
              controls
              src="https://www.w3schools.com/html/horse.mp3" // Example audio URL
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                toast({
                  title: "Podcast Ended",
                  description: "You've reached the end of this episode."
                });
              }}
              onError={() => {
                setIsPlaying(false);
                toast({
                  title: "Error",
                  description: "Failed to load podcast. Please try again.",
                  variant: "destructive"
                });
              }}
            />
            <div className="flex items-center justify-between">
              <Button 
                onClick={togglePlayback}
                className="bg-red-600 hover:bg-red-700"
              >
                {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                {activePodcastId && (
                  <span>{podcasts.find(p => p.id === activePodcastId)?.duration}</span>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Live Streaming Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <span className="border-l-4 border-red-600 pl-4">Live Streaming</span>
          </h2>
          <Button
            variant="outline"
            className="group hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-200"
          >
            View All Streams
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveStreams.map((stream) => (
            <Card key={stream.id} className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={stream.thumbnail}
                    alt={stream.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => handleStreamAction(stream)}
                    >
                      <Play className="h-6 w-6 mr-2" />
                      {stream.isLive ? 'Watch Live' : 'Set Reminder'}
                    </Button>
                  </div>
                  {stream.isLive && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-red-600 text-white px-3 py-1 text-xs font-bold rounded-full flex items-center animate-pulse">
                        <Radio className="h-3 w-3 mr-1" />
                        LIVE
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="bg-black/70 text-white px-2 py-1 text-xs rounded flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      {stream.viewers}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-red-600 transition-colors">
                    {stream.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    {stream.description}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>{stream.startTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Podcast Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <span className="border-l-4 border-red-600 pl-4">Podcasts</span>
          </h2>
          <Button
            variant="outline"
            className="group hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-200"
          >
            View All Podcasts
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {podcasts.map((podcast) => (
            <Card key={podcast.id} className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={podcast.thumbnail}
                    alt={podcast.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button 
                      size="lg" 
                      className="bg-red-600 hover:bg-red-700 rounded-full"
                      onClick={() => handlePodcastPlay(podcast)}
                    >
                      <Play className="h-6 w-6" />
                    </Button>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="bg-black/70 text-white px-2 py-1 text-xs rounded">
                      {podcast.duration}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs font-semibold text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">
                      {podcast.episode}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white leading-tight mb-2 group-hover:text-red-600 transition-colors">
                    {podcast.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    {podcast.description}
                  </p>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    <span>{podcast.publishedAt}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StreamingSection;
