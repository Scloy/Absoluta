import React from 'react';
import { motion } from 'framer-motion';
import { Users, ChevronRight } from 'lucide-react';

const ExclusiveGroup = () => {
  const groupLink = "https://chat.whatsapp.com/IhGI7l0ZW9lIhkk3SHRSIx?brid=YWdncwFINRrqDADK6KFKpI7KlMhT";

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-brand-brown p-8 md:p-20 overflow-hidden shadow-2xl"
        >
          {/* Decorative Pattern Overlay */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left max-w-2xl">
              <div className="flex items-center justify-center lg:justify-start gap-3 text-brand-gold mb-6">
                <Users size={24} />
                <span className="text-xs uppercase tracking-[0.4em] font-bold">Comunidade VIP</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-heading text-white mb-6 italic leading-tight">
                Faça Parte do Nosso <br /> Grupo Exclusivo
              </h2>
              
              <p className="text-brand-pearl/70 text-lg font-body font-light mb-8 max-w-xl">
                Receba novidades em primeira mão, promoções relâmpago e conteúdos exclusivos sobre moda diretamente no seu WhatsApp.
              </p>
            </div>

            <div className="flex-shrink-0">
              <a 
                href={groupLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 bg-brand-gold text-brand-shadow px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-white transition-all duration-500 shadow-xl"
              >
                Quero Entrar Agora
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Abstract Gold Glow */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-gold/10 blur-[100px] rounded-full"></div>
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-gold/5 blur-[100px] rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExclusiveGroup;
