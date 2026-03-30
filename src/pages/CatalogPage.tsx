import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, Star } from 'lucide-react';
import { useApp } from '../AppContext';
import { SAMPLE_PRODUCTS, FragranceFamily } from '../data';

export const CatalogPage = () => {
  const { navigateTo, toggleWishlist, wishlist } = useApp();
  const [activeFamily, setActiveFamily] = useState<FragranceFamily | 'All'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [priceRange, setPriceRange] = useState(6000);
  const families: (FragranceFamily | 'All')[] = ['All', 'Floral', 'Oriental', 'Fresh', 'Woody', 'Fruity'];

  const filteredProducts = SAMPLE_PRODUCTS
    .filter(p => activeFamily === 'All' || p.family === activeFamily)
    .filter(p => p.price <= priceRange)
    .filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.notes.top.some(n => n.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.notes.middle.some(n => n.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.notes.base.some(n => n.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-8 md:space-y-0">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-display"
          >
            The <span className="italic">Collection</span>
          </motion.h1>
          
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 w-full md:w-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full md:w-64"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" size={16} />
              <input 
                type="text" 
                placeholder="Search notes or names..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-cream/50 border-none py-3 pl-12 pr-4 focus:ring-1 focus:ring-gold focus:outline-none text-sm font-accent transition-all focus:bg-white focus:shadow-lg"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2 text-xs uppercase tracking-widest font-accent"
            >
              <span className="text-charcoal/40">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent border-none focus:ring-0 cursor-pointer font-bold"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-12 shrink-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="font-accent text-xs uppercase tracking-widest mb-6 font-bold">Fragrance Family</h3>
              <div className="space-y-3">
                {families.map((family, i) => (
                  <motion.button
                    key={family}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setActiveFamily(family)}
                    className={`block w-full text-left text-sm transition-all ${
                      activeFamily === family ? 'text-gold font-bold translate-x-2' : 'text-charcoal/60 hover:text-charcoal hover:translate-x-1'
                    }`}
                  >
                    {family}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-accent text-xs uppercase tracking-widest mb-6 font-bold">Price Range</h3>
              <div className="space-y-4">
                <input 
                  type="range" 
                  min="700" 
                  max="6000" 
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-gold" 
                />
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-charcoal/40">
                  <span>KSh 700</span>
                  <span>KSh {priceRange}</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-navy text-white text-center space-y-4 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <p className="font-display italic text-xl relative z-10">Need help?</p>
              <p className="text-xs text-white/60 leading-relaxed relative z-10">Book a 15-minute virtual consultation with our master perfumer.</p>
              <button className="text-gold font-accent text-[10px] uppercase tracking-widest border-b border-gold/30 pb-1 hover:border-gold transition-colors relative z-10">Book Now</button>
            </motion.div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {filteredProducts.length === 0 ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-96 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <p className="text-charcoal/40 font-display italic text-2xl">No fragrances found matching your criteria.</p>
                  <button onClick={() => { setActiveFamily('All'); setSearchQuery(''); }} className="text-gold font-accent text-xs uppercase tracking-widest underline underline-offset-4">Reset Filters</button>
                </motion.div>
              ) : (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16"
                >
                  {filteredProducts.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ 
                        duration: 0.8, 
                        delay: (i % 3) * 0.1,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="group cursor-pointer perspective-1000"
                    >
                      <motion.div 
                        whileHover={{ y: -15, rotateY: 5, rotateX: -2 }}
                        className="relative aspect-[3/4] bg-cream overflow-hidden mb-6 preserve-3d shadow-sm hover:shadow-2xl transition-all duration-500"
                      >
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                          onClick={() => navigateTo('product', product.id)}
                        />
                        
                        {/* Shine Effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-700">
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                        </div>

                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                          className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all duration-300 z-20 ${
                            wishlist.includes(product.id) ? 'bg-gold text-white scale-110' : 'bg-white/80 text-navy hover:bg-gold hover:text-white'
                          }`}
                        >
                          <Heart size={16} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                        </button>

                        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-navy/90 backdrop-blur-md z-10">
                          <button 
                            onClick={() => navigateTo('product', product.id)}
                            className="w-full bg-white text-navy py-3 font-accent text-[10px] uppercase tracking-widest hover:bg-gold hover:text-white transition-colors"
                          >
                            View Details
                          </button>
                        </div>
                      </motion.div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 mb-1">{product.family}</p>
                            <h3 className="text-xl font-display group-hover:text-gold transition-colors">{product.name}</h3>
                          </div>
                          <p className="font-accent font-bold text-sm text-gold">KSh {product.price}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={10} className={i < Math.floor(product.rating) ? "text-gold fill-gold" : "text-cream fill-cream"} />
                          ))}
                          <span className="text-[10px] text-charcoal/40 ml-2">({product.reviewCount})</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
