// src/services/fallbackData.ts

import type { NewsArticle } from './newsApi';

// Fallback data for when the API is not available or during development
export const getFallbackHeadlines = (): NewsArticle[] => [
  {
    id: '1',
    title: 'Ghana Government Launches New Economic Recovery Program',
    excerpt: 'The government has unveiled a comprehensive economic plan aimed at boosting growth and reducing inflation in the coming fiscal year.',
    image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=400&h=300&fit=crop',
    category: 'Economy',
    author: 'Ghana News Agency',
    publishedAt: '2 hours ago',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Black Stars Prepare for Crucial World Cup Qualifier',
    excerpt: 'Ghana\'s national football team begins training camp ahead of their important qualifying match next week.',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=300&fit=crop',
    category: 'Sports',
    author: 'Sports Ghana',
    publishedAt: '3 hours ago',
    readTime: '4 min read'
  },
  {
    id: '3',
    title: 'Major Infrastructure Project Breaks Ground in Kumasi',
    excerpt: 'Construction begins on a transformative urban development project expected to create thousands of jobs in the Ashanti Region.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
    category: 'Development',
    author: 'Kumasi Times',
    publishedAt: '5 hours ago',
    readTime: '6 min read'
  },
  {
    id: '4',
    title: 'Tech Startup Scene Growing Rapidly in Accra',
    excerpt: 'Local technology entrepreneurs are establishing Ghana as an emerging hub for innovation in West Africa.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop',
    category: 'Technology',
    author: 'Tech Ghana',
    publishedAt: '1 day ago',
    readTime: '7 min read'
  }
];

export const getFallbackPoliticsNews = (): NewsArticle[] => [
  {
    id: '5',
    title: 'Parliament Approves New Infrastructure Bill',
    excerpt: 'Major infrastructure development project gets parliamentary approval with focus on rural connectivity and urban renewal.',
    image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&h=300&fit=crop',
    category: 'Politics',
    author: 'Parliamentary News',
    publishedAt: '3 hours ago',
    readTime: '5 min read'
  },
  {
    id: '6',
    title: 'President Addresses Nation on Economic Progress',
    excerpt: 'In a televised address, the President outlined achievements and challenges in implementing the national economic agenda.',
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=400&h=300&fit=crop',
    category: 'Politics',
    author: 'Presidential Press',
    publishedAt: '5 hours ago',
    readTime: '8 min read'
  },
  {
    id: '7',
    title: 'Local Government Elections Set for Next Month',
    excerpt: 'Electoral Commission announces dates for local assembly elections across all regions.',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&h=300&fit=crop',
    category: 'Politics',
    author: 'Electoral News',
    publishedAt: '1 day ago',
    readTime: '6 min read'
  }
];

export const getFallbackBusinessNews = (): NewsArticle[] => [
  {
    id: '8',
    title: 'Cedi Strengthens Against Major Currencies',
    excerpt: 'Ghana\'s currency shows remarkable recovery following implementation of new fiscal policies.',
    image: 'https://images.unsplash.com/photo-1621955964441-c173e01c135c?w=400&h=300&fit=crop',
    category: 'Business',
    author: 'Financial Times Ghana',
    publishedAt: '4 hours ago',
    readTime: '4 min read'
  },
  {
    id: '9',
    title: 'Ghana Stock Exchange Reports Record Trading Volume',
    excerpt: 'Investor confidence rises as the exchange records highest trading figures in five years.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop',
    category: 'Business',
    author: 'Market Watch',
    publishedAt: '7 hours ago',
    readTime: '5 min read'
  },
  {
    id: '10',
    title: 'Agricultural Exports Increase by 25% in Q2',
    excerpt: 'Ghana\'s agricultural sector sees significant growth in international markets with cocoa and cashew leading the way.',
    image: 'https://images.unsplash.com/photo-1574943320219-89283125f7a2?w=400&h=300&fit=crop',
    category: 'Business',
    author: 'Agri Report',
    publishedAt: '1 day ago',
    readTime: '6 min read'
  },
  {
    id: '11',
    title: 'Tech Startup Raises $10M in Series A Funding',
    excerpt: 'Local tech company secures major investment to expand operations across West Africa.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop',
    category: 'Business',
    author: 'Tech Ghana',
    publishedAt: '2 days ago',
    readTime: '3 min read'
  }
];

export const getFallbackSportsNews = (): NewsArticle[] => [
  {
    id: '12',
    title: 'Ghana Premier League Season Kicks Off This Weekend',
    excerpt: 'The new football season begins with exciting matchups scheduled across the country.',
    image: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=400&h=300&fit=crop',
    category: 'Sports',
    author: 'Sports Daily',
    publishedAt: '2 hours ago',
    readTime: '4 min read'
  },
  {
    id: '13',
    title: 'National Athletics Team Wins Five Medals at African Championships',
    excerpt: 'Ghanaian athletes deliver outstanding performances in sprints and field events at continental competition.',
    image: 'https://images.unsplash.com/photo-1556817411-58c45dd94e8b?w=400&h=300&fit=crop',
    category: 'Sports',
    author: 'Athletics Ghana',
    publishedAt: '1 day ago',
    readTime: '5 min read'
  },
  {
    id: '14',
    title: 'Local Boxing Champion Secures International Title Fight',
    excerpt: 'Rising boxing star from Accra prepares for career-defining bout against international champion.',
    image: 'https://images.unsplash.com/photo-1590056115853-c14a3c949d1a?w=400&h=300&fit=crop',
    category: 'Sports',
    author: 'Boxing News',
    publishedAt: '3 days ago',
    readTime: '7 min read'
  }
];

export const getFallbackEntertainmentNews = (): NewsArticle[] => [
  {
    id: '15',
    title: 'Local Film Wins International Award',
    excerpt: 'Ghanaian movie receives prestigious recognition at international film festival.',
    image: 'https://images.unsplash.com/photo-1489599243109-bd09579c9c84?w=400&h=300&fit=crop',
    category: 'Entertainment',
    author: 'Akosua Frimpong',
    publishedAt: '4 hours ago',
    readTime: '3 min read'
  },
  {
    id: '16',
    title: 'Music Festival Attracts Thousands',
    excerpt: 'Annual music festival features top local and international artists in spectacular performances.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    category: 'Entertainment',
    author: 'Kwame Asante',
    publishedAt: '6 hours ago',
    readTime: '5 min read'
  },
  {
    id: '17',
    title: 'Celebrity Chef Opens New Restaurant',
    excerpt: 'Popular television chef launches innovative dining experience featuring traditional Ghanaian cuisine.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
    category: 'Entertainment',
    author: 'Ama Osei',
    publishedAt: '1 day ago',
    readTime: '4 min read'
  },
  {
    id: '18',
    title: 'New Art Exhibition Celebrates Ghanaian Heritage',
    excerpt: 'Contemporary artists showcase works inspired by rich cultural traditions and modern Ghanaian life.',
    image: 'https://images.unsplash.com/photo-1577083552792-a0d669a4a286?w=400&h=300&fit=crop',
    category: 'Entertainment',
    author: 'Kofi Mensah',
    publishedAt: '2 days ago',
    readTime: '6 min read'
  }
];

export const getFallbackArtsCultureNews = (): NewsArticle[] => [
  {
    id: '19',
    title: 'National Art Gallery Unveils Contemporary Exhibition',
    excerpt: 'Local and international artists showcase modern interpretations of traditional themes.',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop',
    category: 'Arts & Culture',
    author: 'Grace Asante',
    publishedAt: '3 hours ago',
    readTime: '4 min read'
  },
  {
    id: '20',
    title: 'Cultural Festival Celebrates Heritage Month',
    excerpt: 'Traditional dances, music, and crafts take center stage in nationwide celebration.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    category: 'Arts & Culture',
    author: 'Kwame Osei',
    publishedAt: '5 hours ago',
    readTime: '6 min read'
  },
  {
    id: '21',
    title: 'Film Industry Receives Government Support',
    excerpt: 'New funding initiative aims to boost local film production and international distribution.',
    image: 'https://images.unsplash.com/photo-1489599542545-b6a9e4a6b34e?w=400&h=300&fit=crop',
    category: 'Arts & Culture',
    author: 'Ama Adjei',
    publishedAt: '1 day ago',
    readTime: '5 min read'
  },
  {
    id: '22',
    title: 'Traditional Crafts See Revival Among Youth',
    excerpt: 'Young Ghanaians embrace traditional craftsmanship, blending heritage with modern design approaches.',
    image: 'https://images.unsplash.com/photo-1510832842230-87253f48d74f?w=400&h=300&fit=crop',
    category: 'Arts & Culture',
    author: 'Kofi Mensah',
    publishedAt: '2 days ago',
    readTime: '5 min read'
  }
];

export const getFallbackElectionsNews = (): NewsArticle[] => [
  {
    id: '23',
    title: 'Electoral Commission Announces Voter Registration Drive',
    excerpt: 'New initiative aims to register eligible voters ahead of upcoming local assembly elections.',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&h=300&fit=crop',
    category: 'Elections',
    author: 'Daniel Osei',
    publishedAt: '2 hours ago',
    readTime: '4 min read'
  },
  {
    id: '24',
    title: 'Presidential Candidates Prepare for Debates',
    excerpt: 'Major political parties finalize their campaign strategies as debate season approaches.',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
    category: 'Elections',
    author: 'Patricia Adjei',
    publishedAt: '5 hours ago',
    readTime: '6 min read'
  },
  {
    id: '25',
    title: 'Youth Engagement in Democratic Process Increases',
    excerpt: 'Record number of young voters expected to participate in upcoming elections in Ghana.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    category: 'Elections',
    author: 'Emmanuel Nkrumah',
    publishedAt: '1 day ago',
    readTime: '5 min read'
  },
  {
    id: '26',
    title: 'International Observers to Monitor Upcoming Elections',
    excerpt: 'Foreign election monitoring groups confirm participation in Ghana\'s electoral process.',
    image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=400&h=300&fit=crop',
    category: 'Elections',
    author: 'Sophia Asare',
    publishedAt: '2 days ago',
    readTime: '4 min read'
  }
];

// Add more category-specific fallback data as needed