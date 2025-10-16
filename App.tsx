import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { BlogPage } from './components/BlogPage';
import { BlogPostDetail } from './components/BlogPostDetail';
import { BlogAdmin } from './components/BlogAdmin';
import { InitiativesPage } from './components/InitiativesPage';
import { CollaborationsPage } from './components/CollaborationsPage';
import { ContactPage } from './components/ContactPage';
import { ProductDetail } from './components/ProductDetail';
import { Analytics, trackPageView } from './components/Analytics';
import { motion, AnimatePresence } from "framer-motion"


export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setCurrentPage(hash);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: string) => {
    window.location.hash = page;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Track page view
    const pageTitle = getPageTitle(page);
    trackPageView(`/${page}`, pageTitle);
  };

  const getPageTitle = (page: string): string => {
    const titles: Record<string, string> = {
      home: 'Fase Fort – Nigerian Luxury & Artisan Craftsmanship',
      about: 'About Fase Fort – Our Story, Mission & Team',
      blog: 'The Fashion Series Blog – Design, Culture & Craft Stories',
      'blog-admin': 'Blog Admin - Fase Fort',
      initiatives: 'Fase Fort Initiatives – Empowering Artisans & Cultural Innovation',
      collaborations: 'Fase Fort Collaborations – Creative Partnerships & Global Alliances',
      contact: 'Contact Fase Fort – Partnership & Media Inquiries',
    };
    return titles[page] || titles.home;
  };

  const renderPage = () => {
    // Handle blog post detail pages
    if (currentPage.startsWith('blog-post-')) {
      const postId = parseInt(currentPage.replace('blog-post-', ''));
      return <BlogPostDetail postId={postId} onBack={() => navigate('blog')} onNavigate={navigate} />;
    }

    // Handle product detail pages
    if (currentPage.startsWith('product-')) {
      const productId = parseInt(currentPage.replace('product-', ''));
      return <ProductDetail productId={productId} onBack={() => navigate('home')} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage />;
      case 'blog':
        return <BlogPage onNavigate={navigate} />;
      case 'blog-admin':
        return <BlogAdmin />;
      case 'initiatives':
        return <InitiativesPage onNavigate={navigate} />;
      case 'collaborations':
        return <CollaborationsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <>
      <Analytics />
      {currentPage === 'blog-admin' ? (
        renderPage()
      ) : (
        <Layout currentPage={currentPage} onNavigate={navigate}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </Layout>
      )}
    </>
  );
}
