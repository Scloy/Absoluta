import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ onCategoryChange, cartCount, onOpenCart }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Sobre', href: '#sobre', type: 'scroll' },
    { name: 'Looks', href: '#catalogo', type: 'filter', category: 'Looks' },
    { name: 'Acessórios', href: '#catalogo', type: 'filter', category: 'Acessórios' },
    { name: 'Golfe Class', href: '#catalogo', type: 'filter', category: 'Golfe Class' },
    { name: 'Contato', href: '#contato', type: 'scroll' }
  ];

  const handleNavClick = (item) => {
    setIsMenuOpen(false);
    if (item.type === 'filter' && onCategoryChange) {
      onCategoryChange(item.category);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass border-b border-brand-gold/20">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-brand-brown"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-3xl font-heading font-bold tracking-[0.2em] text-brand-gold uppercase">
            Absoluta
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold mt-1 font-medium whitespace-nowrap opacity-80">
            Estilo e Elegância
          </span>
        </div>

        {/* Desktop Menu (Hidden for this mobile-first bio link style, but good to have) */}
        <nav className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <a 
              key={item.name}
              href={item.href}
              onClick={() => handleNavClick(item)}
              className="text-xs uppercase tracking-widest text-brand-brown hover:text-brand-gold transition-colors font-medium"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Cart Icon */}
        <button 
          onClick={onOpenCart}
          className="text-brand-brown relative group p-2"
        >
          <ShoppingBag size={22} className="group-hover:text-brand-gold transition-colors" />
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute top-0 right-0 w-5 h-5 bg-brand-gold text-white text-[10px] rounded-full flex items-center justify-center font-bold shadow-md"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-white border-b border-brand-gold/20 lg:hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-6">
              {menuItems.map((item) => (
                <a 
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavClick(item)}
                  className="text-sm uppercase tracking-[0.2em] text-brand-brown font-medium"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
