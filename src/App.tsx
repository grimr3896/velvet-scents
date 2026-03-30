import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from './AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

export default function App() {
  const { currentPage } = useApp();

  return (
    <div className="min-h-screen flex flex-col selection:bg-gold selection:text-white">
      <Header />
      <CartSidebar />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'catalog' && <CatalogPage />}
            {currentPage === 'product' && <ProductDetailPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      
      {/* Global Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[100] origin-left"
        style={{ scaleX: 0 }} // This would normally use useScroll from framer-motion
      />
    </div>
  );
}
