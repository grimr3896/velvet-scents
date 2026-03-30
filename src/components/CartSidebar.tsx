import React from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';

export const CartSidebar = () => {
  const { cart, isCartOpen, setCartOpen, removeFromCart, updateCartQuantity } = useApp();
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
          />
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white/95 backdrop-blur-xl z-[80] shadow-2xl flex flex-col perspective-1000 border-l border-gold/10"
          >
            <div className="p-8 border-b border-cream flex items-center justify-between bg-white/50">
              <div className="space-y-1">
                <h2 className="text-2xl font-display tracking-widest">YOUR CART</h2>
                <p className="text-[10px] text-gold uppercase tracking-[0.2em] font-accent">{cart.length} ITEMS SELECTED</p>
              </div>
              <button 
                onClick={() => setCartOpen(false)} 
                className="p-2 hover:bg-cream rounded-full transition-all duration-300 hover:rotate-90"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                  <motion.div
                    animate={{ 
                      y: [0, -15, 0],
                      rotateZ: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full" />
                    <ShoppingBag size={64} className="text-gold relative z-10" />
                  </motion.div>
                  <div className="space-y-2">
                    <p className="text-charcoal/80 font-display italic text-xl">Your collection is empty</p>
                    <p className="text-[10px] text-charcoal/40 uppercase tracking-widest font-accent max-w-[200px] mx-auto leading-relaxed">Discover our signature fragrances and find your perfect match.</p>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCartOpen(false)}
                    className="bg-navy text-white px-10 py-4 font-accent text-[10px] uppercase tracking-widest hover:bg-gold transition-all duration-500 shadow-xl hover:shadow-gold/20"
                  >
                    Explore Collection
                  </motion.button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {cart.map((item, i) => (
                    <motion.div 
                      key={`${item.id}-${item.selectedSize}`}
                      initial={{ opacity: 0, x: 30, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      exit={{ opacity: 0, x: 50, scale: 0.9 }}
                      transition={{ 
                        delay: i * 0.1,
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="flex space-x-6 group relative"
                    >
                      <div className="w-24 h-32 bg-cream overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500 perspective-1000">
                        <motion.img 
                          whileHover={{ scale: 1.15, rotateY: 10, rotateX: -5 }}
                          src={item.images[0]} 
                          alt={item.name} 
                          className="w-full h-full object-cover preserve-3d transition-transform duration-700" 
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <h3 className="font-display text-lg group-hover:text-gold transition-colors">{item.name}</h3>
                            <p className="text-gold text-[10px] uppercase tracking-widest font-accent font-bold">{item.selectedSize}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                            className="p-1 text-charcoal/20 hover:text-red-400 transition-colors hover:bg-red-50 rounded-full"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center bg-cream/50 rounded-sm overflow-hidden border border-cream">
                            <button 
                              onClick={() => updateCartQuantity(item.id, item.selectedSize, -1)}
                              className="px-3 py-1.5 hover:bg-gold hover:text-white transition-all duration-300 text-xs"
                            >-</button>
                            <span className="px-4 text-xs font-accent font-bold">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.id, item.selectedSize, 1)}
                              className="px-3 py-1.5 hover:bg-gold hover:text-white transition-all duration-300 text-xs"
                            >+</button>
                          </div>
                          <p className="font-accent font-bold text-sm text-gold">KSh {item.price * item.quantity}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 bg-cream/20 backdrop-blur-md border-t border-gold/10 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center font-accent text-[10px] uppercase tracking-[0.2em] text-charcoal/40">
                    <span>Subtotal</span>
                    <span>KSh {subtotal}</span>
                  </div>
                  <div className="flex justify-between items-center font-accent text-[10px] uppercase tracking-[0.2em] text-charcoal/40">
                    <span>Shipping</span>
                    <span className="text-gold">Calculated at checkout</span>
                  </div>
                  <div className="pt-4 flex justify-between items-center">
                    <span className="font-display text-xl">Total</span>
                    <motion.span 
                      key={subtotal}
                      initial={{ scale: 1.2, color: '#d4af37' }}
                      animate={{ scale: 1, color: '#1a1a2e' }}
                      className="font-display text-2xl text-navy"
                    >
                      KSh {subtotal}
                    </motion.span>
                  </div>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-navy text-white py-5 font-accent text-[10px] uppercase tracking-widest hover:bg-gold transition-all duration-500 shadow-2xl hover:shadow-gold/30 relative overflow-hidden group"
                >
                  <span className="relative z-10 tracking-[0.3em] font-bold">Complete Purchase</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                </motion.button>
                
                <p className="text-[9px] text-charcoal/40 uppercase tracking-widest text-center italic">Secure encrypted checkout powered by Stripe</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
