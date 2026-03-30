import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';

export const Header = () => {
  const { cart, wishlist, navigateTo, setCartOpen, currentPage } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', page: 'catalog' as const },
    { name: 'Collections', page: 'home' as const },
    { name: 'About', page: 'home' as const },
    { name: 'Contact', page: 'home' as const },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? 'bg-white/80 backdrop-blur-xl py-4 shadow-2xl border-b border-gold/10' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.button 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigateTo('home')}
          className={`text-3xl font-display font-bold tracking-[0.3em] transition-all duration-500 perspective-1000 ${
            isScrolled ? 'text-navy' : 'text-white'
          }`}
          whileHover={{ rotateY: 20, scale: 1.05, color: '#d4af37' }}
        >
          L'ESSENCE
        </motion.button>

        <nav className="hidden md:flex items-center space-x-12">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => navigateTo(link.page)}
              className={`font-accent text-[10px] uppercase tracking-[0.25em] relative group transition-all duration-500 perspective-1000 ${
                isScrolled ? 'text-charcoal' : 'text-white/80 hover:text-white'
              }`}
              whileHover={{ y: -2, rotateX: 10 }}
            >
              <span className="relative z-10">{link.name}</span>
              <motion.span 
                className={`absolute -bottom-2 left-0 h-0.5 bg-gold transition-all duration-500 rounded-full ${
                  currentPage === link.page ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
                layoutId="navUnderline"
              />
            </motion.button>
          ))}
        </nav>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className={`flex items-center space-x-8 ${isScrolled ? 'text-charcoal' : 'text-white'}`}
        >
          <motion.button whileHover={{ scale: 1.2, rotate: 10 }} className="hover:text-gold transition-all duration-300"><Search size={18} /></motion.button>
          <motion.button 
            whileHover={{ scale: 1.2, rotate: -10 }} 
            className="hover:text-gold transition-all duration-300 relative"
          >
            <Heart size={18} />
            <AnimatePresence>
              {wishlist.length > 0 && (
                <motion.span 
                  initial={{ scale: 0, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0, y: 10 }}
                  className="absolute -top-2.5 -right-2.5 bg-gold text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold shadow-lg border border-white/20"
                >
                  {wishlist.length}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.2, rotate: 10 }}
            onClick={() => setCartOpen(true)}
            className="hover:text-gold transition-all duration-300 relative"
          >
            <ShoppingBag size={18} />
            <AnimatePresence>
              {cart.length > 0 && (
                <motion.span 
                  initial={{ scale: 0, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0, y: 10 }}
                  className="absolute -top-2.5 -right-2.5 bg-gold text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold shadow-lg border border-white/20"
                >
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <button 
            className="md:hidden hover:text-gold transition-all duration-300"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-navy/95 backdrop-blur-2xl z-[60] flex flex-col items-center justify-center space-y-12"
          >
            <motion.button 
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="absolute top-8 right-8 text-white hover:text-gold transition-all duration-500"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </motion.button>
            <div className="flex flex-col items-center space-y-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, y: 30, rotateX: -45 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -30, rotateX: 45 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  onClick={() => {
                    navigateTo(link.page);
                    setMobileMenuOpen(false);
                  }}
                  className="text-white font-display text-5xl hover:text-gold transition-all duration-500 hover:tracking-widest perspective-1000"
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 flex space-x-8 text-white/40 text-[10px] uppercase tracking-widest font-accent"
            >
              <span>Instagram</span>
              <span>Facebook</span>
              <span>Pinterest</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
