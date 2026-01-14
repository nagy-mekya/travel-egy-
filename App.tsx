import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { TourListingPage } from './pages/TourListingPage';
import { TourDetailsPage } from './pages/TourDetailsPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { BookingFlowPage } from './pages/BookingFlowPage';
import { CruisesPage } from './pages/CruisesPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { AuthPage } from './pages/AuthPage';
import { ContentPage } from './pages/ContentPage';

// Define available pages
export type Page = 
  | 'home' 
  | 'tours' 
  | 'tour-details' 
  | 'dashboard' 
  | 'booking' 
  | 'cruises' 
  | 'destinations' 
  | 'blog' 
  | 'blog-post'
  | 'contact' 
  | 'auth'
  | 'about' 
  | 'careers' 
  | 'press' 
  | 'help' 
  | 'terms' 
  | 'privacy' 
  | 'cancellation' 
  | 'sitemap';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'EGP';

const EXCHANGE_RATES: Record<Currency, { rate: number; symbol: string }> = {
  USD: { rate: 1, symbol: '$' },
  EUR: { rate: 0.92, symbol: '€' },
  GBP: { rate: 0.79, symbol: '£' },
  EGP: { rate: 48.50, symbol: 'E£' }
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currency, setCurrency] = useState<Currency>('USD');

  const navigate = (page: Page) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(page);
  };

  const formatPrice = (usdPrice: number): string => {
    const config = EXCHANGE_RATES[currency];
    const converted = Math.round(usdPrice * config.rate);
    return `${config.symbol}${converted.toLocaleString()}`;
  };

  const mainPadding = currentPage === 'home' ? 'pt-0' : 'pt-[72px] md:pt-[80px]';

  return (
    <div className="flex flex-col min-h-screen bg-background-light overflow-x-hidden">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={navigate} 
        currency={currency} 
        setCurrency={setCurrency} 
      />
      
      <main className={`flex-grow w-full ${mainPadding}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            {currentPage === 'home' && <HomePage onNavigate={navigate} formatPrice={formatPrice} />}
            {currentPage === 'tours' && <TourListingPage onNavigate={navigate} formatPrice={formatPrice} />}
            {currentPage === 'tour-details' && <TourDetailsPage onNavigate={navigate} formatPrice={formatPrice} />}
            {currentPage === 'dashboard' && <UserDashboardPage onNavigate={navigate} />}
            {currentPage === 'booking' && <BookingFlowPage onNavigate={navigate} formatPrice={formatPrice} />}
            {currentPage === 'cruises' && <CruisesPage onNavigate={navigate} formatPrice={formatPrice} />}
            {currentPage === 'destinations' && <DestinationsPage onNavigate={navigate} />}
            {currentPage === 'blog' && <BlogPage onNavigate={navigate} />}
            {currentPage === 'blog-post' && <BlogPostPage onNavigate={navigate} />}
            {currentPage === 'contact' && <ContactPage onNavigate={navigate} />}
            {currentPage === 'auth' && <AuthPage onNavigate={navigate} />}
            
            {(['about', 'careers', 'press', 'help', 'terms', 'privacy', 'cancellation', 'sitemap'].includes(currentPage)) && (
              <ContentPage page={currentPage} onNavigate={navigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;