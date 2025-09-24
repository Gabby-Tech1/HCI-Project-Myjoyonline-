
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import News from "./pages/News";
import ArtsCulture from "./pages/ArtsCulture";
import Politics from "./pages/Politics";
import Business from "./pages/Business";
import Sports from "./pages/Sports";
import Opinion from "./pages/Opinion";
import Research from "./pages/Research";
import LiveTVRadio from "./pages/LiveTVRadio";
import Media from "./pages/Media";
import Elections from "./pages/Elections";
import Entertainment from "./pages/Entertainment";
import SearchResults from "./pages/SearchResults";
import ArticleDetail from "./pages/ArticleDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/news" element={<News />} />
          <Route path="/arts-culture" element={<ArtsCulture />} />
          <Route path="/politics" element={<Politics />} />
          <Route path="/business" element={<Business />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/opinion" element={<Opinion />} />
          <Route path="/research" element={<Research />} />
          <Route path="/live-tv-radio" element={<LiveTVRadio />} />
          <Route path="/media" element={<Media />} />
          <Route path="/elections" element={<Elections />} />
          <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          {/* Placeholder routes for additional categories */}
          <Route path="/health" element={<NotFound />} />
          <Route path="/education" element={<NotFound />} />
          <Route path="/technology" element={<NotFound />} />
          <Route path="/lifestyle" element={<NotFound />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
