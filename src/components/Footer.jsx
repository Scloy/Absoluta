import React from 'react';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contato" className="bg-brand-brown pt-20 pb-10 border-t border-brand-gold/10 text-brand-pearl">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 text-center md:text-left">

          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start mb-6">
            <span className="text-2xl font-heading font-bold tracking-[0.2em] text-brand-gold uppercase">
              Absoluta
            </span>
            <p className="text-brand-pearl/60 text-sm max-w-xs leading-relaxed mt-4">
              Referência em moda feminina e estilo em São Sebastião do Paraíso. Qualidade, preço justo e atendimento personalizado.
            </p>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-brand-gold mb-6">Localização</h4>
            <div className="flex items-start gap-3 text-brand-pearl/70 text-sm">
              <MapPin size={20} className="text-brand-gold flex-shrink-0" />
              <p>
                Rua Pimenta de Pádua 1885, Lagoinha<br />
                São Sebastião do Paraíso - MG
              </p>
            </div>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-brand-gold mb-6">Siga-nos</h4>
            <a
              href="https://instagram.com/absolutaparaiso"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-brand-pearl/70 hover:text-brand-gold transition-colors text-sm"
            >
              <Instagram size={20} />
              @absolutaparaiso
            </a>
          </div>
        </div>

        <div className="border-t border-brand-gold/10 pt-8 flex flex-col md:flex-row justify-start items-center gap-8">
          <p className="text-[10px] uppercase tracking-widest text-brand-pearl/40">
            © 2026 Absoluta Boutique. Todos os direitos reservados.
          </p>
          <p className="text-[10px] uppercase tracking-widest text-brand-pearl/40">
            Design por <a href="https://scloy.github.io/QuickS_/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">QuickS</a>
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/553597801174"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group"
      >
        <MessageCircle size={32} fill="currentColor" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-brand-brown px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Fale Conosco
        </span>
      </a>
    </footer>
  );
};

export default Footer;
