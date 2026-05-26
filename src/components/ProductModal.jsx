import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, ShoppingBag } from 'lucide-react';

const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const sizes = ['P', 'M', 'G', 'GG'];

  if (!product) return null;

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`Olá! Gostaria de comprar o produto: ${product.name}\nTamanho: ${selectedSize}\nPreço: ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}`);
    window.open(`https://wa.me/553597801174?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-shadow/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full text-brand-brown hover:bg-brand-gold hover:text-white transition-all"
            >
              <X size={24} />
            </button>

            {/* Left: Image */}
            <div className="w-full md:w-1/2 aspect-[3/4] overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right: Details */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gold font-bold mb-4 block">
                {product.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-heading text-brand-brown mb-4 italic">
                {product.name}
              </h2>
              <p className="text-2xl font-body font-light text-brand-brown/80 mb-8">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
              </p>

              <div className="mb-10">
                <span className="text-[10px] uppercase tracking-widest text-brand-brown font-bold mb-4 block">
                  Selecione o Tamanho
                </span>
                <div className="flex gap-3">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 flex items-center justify-center border text-xs font-bold transition-all ${
                        selectedSize === size 
                        ? 'bg-brand-brown text-white border-brand-brown shadow-lg' 
                        : 'border-brand-gold/30 text-brand-brown hover:border-brand-gold'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => {
                    onAddToCart({ ...product, selectedSize });
                    onClose();
                  }}
                  className="w-full flex items-center justify-center gap-3 bg-brand-brown text-white py-5 text-xs uppercase tracking-widest font-bold hover:bg-brand-gold hover:text-brand-shadow transition-all duration-300 shadow-xl"
                >
                  <ShoppingBag size={20} />
                  Adicionar ao Carrinho
                </button>
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full flex items-center justify-center gap-3 bg-transparent text-brand-brown border border-brand-brown/20 py-5 text-xs uppercase tracking-widest font-bold hover:bg-brand-bg transition-all duration-300"
                >
                  <MessageCircle size={20} />
                  Comprar Agora via WhatsApp
                </button>
                <p className="text-[10px] text-center text-brand-brown/40 uppercase tracking-widest">
                  Pagamento via PIX, Cartão ou na Loja
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-brand-gold/10">
                <div className="flex items-center gap-4 text-brand-brown/60 text-xs">
                  <ShoppingBag size={16} className="text-brand-gold" />
                  <span>Produto disponível para pronta entrega em São Sebastião do Paraíso.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
