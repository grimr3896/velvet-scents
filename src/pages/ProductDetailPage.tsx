import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Star, Heart, Share2, ChevronDown } from 'lucide-react';
import { useApp } from '../AppContext';
import { SAMPLE_PRODUCTS } from '../data';

export const ProductDetailPage = () => {
  const { selectedProductId, navigateTo, addToCart, toggleWishlist, wishlist } = useApp();
  const product = SAMPLE_PRODUCTS.find(p => p.id === selectedProductId);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0].size || '');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const currentPrice = product.sizes.find(s => s.size === selectedSize)?.price || product.price;

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <motion.button 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigateTo('catalog')}
          className="flex items-center text-[10px] uppercase tracking-widest text-charcoal/40 hover:text-gold transition-colors mb-12"
        >
          <ArrowRight size={14} className="rotate-180 mr-2" /> Back to Collection
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left: Images */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] bg-cream overflow-hidden perspective-1000 group shadow-2xl"
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotateZ: [0, 1, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="w-full h-full"
              >
                <motion.img 
                  whileHover={{ scale: 1.1, rotateY: 5, rotateX: -5 }}
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover preserve-3d transition-transform duration-700" 
                />
              </motion.div>
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-6 py-3 shadow-xl z-10 border border-gold/20"
              >
                <p className="text-[10px] uppercase tracking-widest text-gold font-bold">Limited Edition</p>
              </motion.div>

              {/* Reflection Effect */}
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
            </motion.div>

            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="aspect-square bg-cream cursor-pointer overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <img src={product.images[0]} alt={`${product.name} ${i}`} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <p className="text-gold font-accent text-xs uppercase tracking-[0.3em]">{product.brand}</p>
              <h1 className="text-5xl md:text-6xl font-display">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(product.rating) ? "text-gold fill-gold" : "text-cream fill-cream"} />
                  ))}
                </div>
                <span className="text-xs text-charcoal/40 uppercase tracking-widest">{product.reviewCount} Reviews</span>
              </div>
              <motion.p 
                key={currentPrice}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-3xl font-display text-gold"
              >
                KSh {currentPrice}
              </motion.p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-charcoal/60 leading-relaxed italic text-lg">"{product.shortDescription}"</p>
              <p className="text-charcoal/60 leading-relaxed">{product.description}</p>
            </motion.div>

            {/* Scent Pyramid */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="py-8 border-y border-cream space-y-8"
            >
              <h3 className="font-accent text-xs uppercase tracking-widest font-bold">Fragrance Profile</h3>
              <div className="space-y-6">
                {[
                  { label: 'Top Notes', notes: product.notes.top },
                  { label: 'Heart Notes', notes: product.notes.middle },
                  { label: 'Base Notes', notes: product.notes.base }
                ].map((section, i) => (
                  <div key={section.label} className="flex items-start space-x-6">
                    <span className="w-20 text-[10px] uppercase tracking-widest text-gold font-bold pt-1">{section.label}</span>
                    <div className="flex flex-wrap gap-2">
                      {section.notes.map((note, j) => (
                        <motion.span 
                          key={note}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.4 + (i * 0.1) + (j * 0.05) }}
                          className="px-3 py-1 bg-cream text-[10px] uppercase tracking-widest hover:bg-gold hover:text-white transition-colors cursor-default"
                        >
                          {note}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="font-accent text-xs uppercase tracking-widest font-bold">Select Size</h3>
                <div className="flex space-x-4">
                  {product.sizes.map(s => (
                    <motion.button
                      key={s.size}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSize(s.size)}
                      className={`px-6 py-3 border font-accent text-xs uppercase tracking-widest transition-all ${
                        selectedSize === s.size ? 'border-navy bg-navy text-white shadow-lg' : 'border-cream hover:border-gold text-charcoal/60'
                      }`}
                    >
                      {s.size}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <div className="flex items-center border border-cream">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-6 py-4 hover:bg-cream transition-colors">-</button>
                  <span className="px-6 font-accent font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="px-6 py-4 hover:bg-cream transition-colors">+</button>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className={`flex-1 font-accent text-xs uppercase tracking-widest transition-all duration-500 shadow-xl relative overflow-hidden ${
                    isAdded ? 'bg-gold text-white' : 'bg-navy text-white hover:bg-gold'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {isAdded ? (
                      <motion.span 
                        key="added"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="flex items-center justify-center"
                      >
                        Added to Cart
                      </motion.span>
                    ) : (
                      <motion.span 
                        key="add"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                      >
                        Add to Cart
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 border transition-colors ${
                    wishlist.includes(product.id) ? 'border-gold bg-gold text-white' : 'border-cream hover:border-gold text-charcoal/40'
                  }`}
                >
                  <Heart size={20} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                </motion.button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-8 border-t border-cream">
              <div className="flex space-x-6">
                <button className="flex items-center text-[10px] uppercase tracking-widest text-charcoal/40 hover:text-navy transition-colors">
                  <Share2 size={14} className="mr-2" /> Share
                </button>
                <button className="flex items-center text-[10px] uppercase tracking-widest text-charcoal/40 hover:text-navy transition-colors">
                  <ChevronDown size={14} className="mr-2" /> Reviews
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
