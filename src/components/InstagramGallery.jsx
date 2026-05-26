import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const InstagramGallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1475180098004-ca77a66827be?q=80&w=1972&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=1974&auto=format&fit=crop"
  ];

  return (
    <section className="py-24 bg-brand-bg border-y border-brand-gold/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading text-brand-brown italic mb-2">#AbsolutaNoInstagram</h2>
          <p className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold">Inspire-se com nossa comunidade</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square group overflow-hidden cursor-pointer"
            >
              <img 
                src={img} 
                alt={`Instagram look ${index}`} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-brown/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white" size={24} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://instagram.com/absolutaparaiso" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-brand-brown border-b-2 border-brand-gold pb-2 hover:text-brand-gold transition-colors"
          >
            Siga @absolutaparaiso
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramGallery;
