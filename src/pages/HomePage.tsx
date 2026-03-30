import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { useApp } from '../AppContext';
import { ThreeBackground } from '../components/ThreeBackground';

export const HomePage = () => {
  const { navigateTo } = useApp();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const title = "Discover Your Signature Scent";
  const words = title.split(" ");

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0 z-0">
          <motion.img 
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Perfume" 
            className="w-full h-full object-cover"
            style={{ opacity }}
          />
          <div className="absolute inset-0 bg-navy/50 z-10" />
          <ThreeBackground />
        </motion.div>
        
        <motion.div 
          style={{ y: y1, opacity }}
          className="relative z-20 container mx-auto px-6"
        >
          <div className="perspective-1000">
            <h1 className="text-6xl md:text-8xl font-display mb-8 leading-tight preserve-3d">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 50, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="inline-block mr-4 last:mr-0"
                >
                  {word === "Signature" || word === "Scent" ? (
                    <span className="italic text-gold">{word}</span>
                  ) : word}
                </motion.span>
              ))}
            </h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 1, delay: 1 }}
            className="font-accent text-sm uppercase tracking-[0.3em] mb-12 max-w-lg mx-auto"
          >
            Exquisite fragrances crafted for the sophisticated soul.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6"
          >
            <button 
              onClick={() => navigateTo('catalog')}
              className="group relative bg-white text-navy px-10 py-5 font-accent text-xs uppercase tracking-widest overflow-hidden transition-all duration-300 shadow-xl hover:shadow-gold/20"
            >
              <span className="relative z-10">Explore Collection</span>
              <motion.div 
                className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300"
              />
            </button>
            <button className="border border-white/30 backdrop-blur-sm px-10 py-5 font-accent text-xs uppercase tracking-widest hover:border-white transition-all duration-300">
              Scent Consultation
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-16 max-w-md mx-auto relative group"
          >
            <div className="glass-morphism rounded-full p-1 flex items-center shadow-2xl transition-all duration-500 group-focus-within:gold-glow group-focus-within:scale-105">
              <Search className="ml-4 text-white/60" size={20} />
              <input 
                type="text" 
                placeholder="Search your essence..." 
                className="bg-transparent border-none focus:ring-0 text-white placeholder:text-white/40 w-full px-4 py-3 font-accent text-sm"
              />
              <button className="bg-gold text-white px-6 py-3 rounded-full font-accent text-[10px] uppercase tracking-widest hover:bg-white hover:text-navy transition-colors">Search</button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-white" />
        </motion.div>
      </section>

      {/* Featured Collections */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <h2 className="text-4xl md:text-5xl font-display mb-6">The Curated <span className="italic">Collections</span></h2>
              <p className="text-charcoal/60 leading-relaxed">Explore our masterfully blended fragrance families, each designed to evoke a unique sensory journey.</p>
            </motion.div>
            <motion.button 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={() => navigateTo('catalog')}
              className="mt-8 md:mt-0 font-accent text-xs uppercase tracking-widest text-gold flex items-center group"
            >
              View All <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { name: 'Floral Symphony', family: 'Floral', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800', desc: 'Timeless elegance in every bloom.' },
              { name: 'Oriental Mystique', family: 'Oriental', img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800', desc: 'Rich, warm, and deeply seductive.' },
              { name: 'Fresh Horizons', family: 'Fresh', img: 'https://images.unsplash.com/photo-1616948055600-8f940c45c6e2?auto=format&fit=crop&q=80&w=800', desc: 'Crisp, clean, and revitalizing.' },
            ].map((col, i) => (
              <motion.div
                key={col.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer relative overflow-hidden bg-cream perspective-1000"
                onClick={() => navigateTo('catalog')}
              >
                <div className="aspect-[3/4] overflow-hidden preserve-3d">
                  <motion.img 
                    src={col.img} 
                    alt={col.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      className="border border-white/40 p-12 text-white text-center"
                    >
                      <p className="font-accent text-[10px] uppercase tracking-[0.3em] mb-4">Collection</p>
                      <h3 className="text-3xl font-display italic">{col.family}</h3>
                    </motion.div>
                  </div>
                </div>
                <div className="mt-8 text-center px-4 pb-8">
                  <h3 className="text-2xl font-display mb-2 group-hover:text-gold transition-colors">{col.name}</h3>
                  <p className="text-charcoal/40 italic text-sm">{col.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scent Explorer Teaser */}
      <section className="py-32 bg-cream/30 relative overflow-hidden">
        <motion.div 
          style={{ y: y2 }}
          className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -mr-32 -mt-32"
        />
        <motion.div 
          style={{ y: y1 }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl -ml-48 -mb-48"
        />
        
        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display mb-8"
          >
            Find Your <span className="italic">Note</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-charcoal/60 mb-16 leading-relaxed"
          >
            Every fragrance tells a story through its notes. From the first bright impression of top notes to the lingering memory of the base, explore the ingredients that define your style.
          </motion.p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Bergamot', 'Sandalwood', 'Jasmine', 'Amber', 'Oud', 'Vanilla', 'Rose', 'Patchouli'].map((note, i) => (
              <motion.button
                key={note}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: '#d4af37', 
                  color: '#fff',
                  boxShadow: '0 10px 20px rgba(212, 175, 55, 0.2)'
                }}
                className="px-8 py-3 border border-gold/30 rounded-full font-accent text-xs uppercase tracking-widest text-gold transition-all duration-300"
              >
                {note}
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
