import React from 'react';
import { Instagram, Facebook, PinIcon as Pinterest, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-display tracking-widest">L'ESSENCE</h3>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Curating the world's most exquisite fragrances since 1994. Experience the art of sensory storytelling.
            </p>
            <div className="flex space-x-4">
              <motion.div whileHover={{ rotateY: 180 }} transition={{ duration: 0.5 }}>
                <Instagram size={20} className="hover:text-gold cursor-pointer transition-colors" />
              </motion.div>
              <motion.div whileHover={{ rotateY: 180 }} transition={{ duration: 0.5 }}>
                <Facebook size={20} className="hover:text-gold cursor-pointer transition-colors" />
              </motion.div>
              <motion.div whileHover={{ rotateY: 180 }} transition={{ duration: 0.5 }}>
                <Pinterest size={20} className="hover:text-gold cursor-pointer transition-colors" />
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-accent text-xs uppercase tracking-widest mb-8 text-gold">Shop</h4>
            <ul className="space-y-4 text-sm text-white/60">
              {['All Fragrances', 'Best Sellers', 'New Arrivals', 'Gift Sets'].map(item => (
                <li key={item} className="hover:text-white cursor-pointer transition-colors relative group w-fit">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-accent text-xs uppercase tracking-widest mb-8 text-gold">Customer Care</h4>
            <ul className="space-y-4 text-sm text-white/60">
              {['Shipping & Returns', 'Scent Consultation', 'FAQ', 'Contact Us'].map(item => (
                <li key={item} className="hover:text-white cursor-pointer transition-colors relative group w-fit">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-accent text-xs uppercase tracking-widest mb-8 text-gold">Newsletter</h4>
            <p className="text-sm text-white/60 mb-6">Join our inner circle for exclusive previews and scent stories.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-transparent border-b border-white/20 py-2 pr-10 focus:outline-none focus:border-gold transition-colors text-sm"
              />
              <button type="submit" className="absolute right-0 bottom-2 text-gold hover:translate-x-1 transition-transform">
                <ArrowRight size={20} />
              </button>
            </form>
          </motion.div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40">
          <p>© 2026 L'ESSENCE LUXURY PERFUMES. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
