import React from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = React.forwardRef(({ product, onSelect, onAddToCart }, ref) => {
  return (
    <motion.div 
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -10 }}
      onClick={() => onSelect(product)}
      className="group bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-brand-gold/10 cursor-pointer"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-brand-gold text-brand-shadow text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
            Novo
          </span>
        )}
      </div>
      
      <div className="p-6 text-center">
        <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-2 block">
          {product.category}
        </span>
        <h3 className="text-lg font-heading text-brand-brown mb-2 group-hover:text-brand-gold transition-colors">
          {product.name}
        </h3>
        <p className="text-xl font-body font-light text-brand-brown/80 mb-6">
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
        </p>
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="w-full flex items-center justify-center gap-3 bg-brand-brown text-white py-4 text-xs uppercase tracking-widest font-bold hover:bg-brand-gold hover:text-brand-shadow transition-all duration-300 group-hover:shadow-lg active:scale-95"
        >
          <ShoppingBag size={18} />
          Adicionar ao Carrinho
        </button>
      </div>
    </motion.div>
  );
});

export default ProductCard;
