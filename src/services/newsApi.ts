// src/services/newsApi.ts

import { useQuery } from '@tanstack/react-query';

// For demo purposes, you'll need to replace this with your actual API key from GNews
// Sign up at https://gnews.io/ to get a free API key
const API_KEY = 'cb2bf7f46497db9cfddb9cfa2a280f81';
const BASE_URL = 'https://gnews.io/api/v4';

// Define the interfaces for the API responses
export interface GNewsArticle {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

export interface GNewsResponse {
  totalArticles: number;
  articles: GNewsArticle[];
}

// Define our app's article interface that matches the existing NewsArticle model
export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  url?: string;
  content?: string;
}

// Utility function to transform GNews article format to our app's format
const transformArticle = (article: GNewsArticle, category: string = 'News'): NewsArticle => {
  // Generate a simple ID based on the title (in a real app, you'd use a proper ID)
  const id = article.title.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 20);
  
  // Calculate an estimated read time based on content length
  const wordCount = article.content?.split(/\s+/).length || 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200)); // Assume 200 words per minute
  
  return {
    id,
    title: article.title,
    excerpt: article.description,
    image: article.image || 'https://via.placeholder.com/400x300?text=No+Image',
    category,
    author: article.source.name,
    publishedAt: formatPublishedDate(article.publishedAt),
    readTime: `${readTime} min read`,
    url: article.url,
    content: article.content
  };
};

// Format the date to a relative time string (e.g., "2 hours ago")
const formatPublishedDate = (dateString: string): string => {
  const now = new Date();
  const publishedDate = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - publishedDate.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} ${days === 1 ? 'day' : 'days'} ago`;
  }
};

// Fetch top headlines for Ghana
export const useGhanaHeadlines = (category: string = '', maxResults: number = 10) => {
  const queryKey = ['ghanaNews', category, maxResults];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      try {
        // Build the URL with appropriate parameters
        let url = `${BASE_URL}/top-headlines?country=gh&apikey=${API_KEY}&max=${maxResults}`;
        
        if (category) {
          url += `&topic=${category.toLowerCase()}`;
        }
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`News API error: ${response.status}`);
        }
        
        const data: GNewsResponse = await response.json();
        
        // Transform the response to match our app's format
        return data.articles.map(article => transformArticle(article, category || 'Ghana'));
      } catch (error) {
        console.error('Error fetching Ghana headlines:', error);
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Search news function
export const useSearchNews = (query: string, maxResults: number = 10) => {
  const queryKey = ['searchNews', query, maxResults];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      try {
        if (!query.trim()) {
          return [];
        }
        
        const url = `${BASE_URL}/search?q=${encodeURIComponent(query)}&country=gh&apikey=${API_KEY}&max=${maxResults}`;
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`News API error: ${response.status}`);
        }
        
        const data: GNewsResponse = await response.json();
        
        // Transform the response to match our app's format
        return data.articles.map(article => transformArticle(article, 'Search'));
      } catch (error) {
        console.error('Error searching news:', error);
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!query.trim(), // Only run the query if there's a search term
  });
};

// Fetch news by specific category
export const useCategoryNews = (category: string, maxResults: number = 10) => {
  const queryKey = ['categoryNews', category, maxResults];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      try {
        // Map our app categories to GNews topics
        const topicMap: Record<string, string> = {
          'Politics': 'politics',
          'Business': 'business',
          'Sports': 'sports',
          'Entertainment': 'entertainment',
          'Health': 'health',
          'Technology': 'technology',
          'Science': 'science',
          // Add more mappings as needed
        };
        
        const topic = topicMap[category] || category.toLowerCase();
        const url = `${BASE_URL}/top-headlines?topic=${topic}&country=gh&apikey=${API_KEY}&max=${maxResults}`;
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`News API error: ${response.status}`);
        }
        
        const data: GNewsResponse = await response.json();
        
        // Transform the response to match our app's format
        return data.articles.map(article => transformArticle(article, category));
      } catch (error) {
        console.error(`Error fetching ${category} news:`, error);
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};