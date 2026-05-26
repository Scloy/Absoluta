import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-32 bg-brand-shadow relative overflow-hidden">
      {/* Subtle Texture/Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading text-brand-pearl mb-6 italic">Exclusividade Absoluta</h2>
            <p className="text-brand-pearl/60 text-lg mb-12 font-body font-light tracking-wide max-w-2xl mx-auto">
              Cadastre-se para receber acesso antecipado às nossas novas coleções, curadorias exclusivas e eventos da boutique.
            </p>

            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto"
                >
                  <input 
                    type="email" 
                    placeholder="Seu melhor e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-grow bg-transparent border-b-2 border-brand-pearl/20 text-brand-pearl px-4 py-4 focus:outline-none focus:border-brand-gold transition-colors font-body text-sm"
                  />
                  <button 
                    type="submit"
                    className="bg-brand-gold text-brand-shadow px-8 py-4 flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] font-bold hover:bg-white transition-all duration-300"
                  >
                    Inscrever-se <ArrowRight size={14} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 text-brand-gold"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-brand-gold flex items-center justify-center">
                    <Check size={32} />
                  </div>
                  <p className="font-heading italic text-2xl">Bem-vindo à nossa lista exclusiva.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
