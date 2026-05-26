import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cart, onRemove, onUpdateQuantity }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const handleCheckout = () => {
    const phoneNumber = "553597801174";
    let message = "Olá, Absoluta! Gostaria de fazer o seguinte pedido:\n\n";
    
    cart.forEach(item => {
      message += `• ${item.quantity}x ${item.name} (${formatCurrency(item.price * item.quantity)})\n`;
    });
    
    message += `\n*Total: ${formatCurrency(subtotal)}*`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-gold/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-brand-gold" size={24} />
                <h2 className="text-xl font-heading text-brand-brown">Seu Carrinho</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-brand-bg rounded-full transition-colors text-brand-brown"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-brand-bg rounded-full flex items-center justify-center">
                    <ShoppingBag size={32} className="text-brand-brown/20" />
                  </div>
                  <p className="text-brand-brown/60 font-body italic">Seu carrinho está vazio.</p>
                  <button 
                    onClick={onClose}
                    className="text-brand-gold uppercase tracking-widest text-xs font-bold border-b border-brand-gold pb-1"
                  >
                    Continuar Comprando
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-32 bg-brand-bg overflow-hidden flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-heading text-brand-brown text-lg">{item.name}</h3>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-brand-brown/40 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <p className="text-brand-gold font-medium mt-1">{formatCurrency(item.price)}</p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-brand-gold/20 rounded-sm">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-2 hover:bg-brand-bg text-brand-brown"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-medium text-brand-brown">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-2 hover:bg-brand-bg text-brand-brown"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="font-heading text-brand-brown font-bold">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-brand-gold/10 space-y-6 bg-brand-bg/30">
                <div className="flex justify-between items-center text-brand-brown">
                  <span className="text-sm uppercase tracking-widest font-medium opacity-60">Subtotal</span>
                  <span className="text-2xl font-heading font-bold">{formatCurrency(subtotal)}</span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-brand-brown text-white py-5 px-6 rounded-sm uppercase tracking-[0.2em] text-xs font-bold hover:bg-brand-gold transition-all duration-500 flex items-center justify-center gap-3 shadow-xl hover:shadow-brand-gold/20"
                >
                  Finalizar Pedido no WhatsApp
                </button>
                
                <p className="text-[10px] text-center text-brand-brown/40 uppercase tracking-widest">
                  Você será redirecionado para o WhatsApp para finalizar.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
