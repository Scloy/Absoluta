import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import SocialProof from './components/SocialProof';
import About from './components/About';
import InstagramGallery from './components/InstagramGallery';
import ExclusiveGroup from './components/ExclusiveGroup';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';

const PRODUCTS = [
  {
    id: 1,
    name: "Vestido Midi Floral",
    category: "Looks",
    price: 349.90,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1976&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 2,
    name: "Blazer Slim Masculino",
    category: "Looks",
    price: 599.90,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1974&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 3,
    name: "Óculos de Sol Premium",
    category: "Acessórios",
    price: 189.90,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop",
    isNew: false
  },
  {
    id: 4,
    name: "Camisa Polo Golfe Class",
    category: "Golfe Class",
    price: 229.90,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1974&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 5,
    name: "Bolsa de Couro Artesanal",
    category: "Acessórios",
    price: 459.90,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1935&auto=format&fit=crop",
    isNew: false
  },
  {
    id: 6,
    name: "Calça Chino Classic",
    category: "Looks",
    price: 279.90,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1974&auto=format&fit=crop",
    isNew: false
  },
  {
    id: 7,
    name: "Vestido Longo de Seda",
    category: "Looks",
    price: 899.90,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1974&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 8,
    name: "Sapato Social Premium",
    category: "Acessórios",
    price: 429.90,
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=2069&auto=format&fit=crop",
    isNew: false
  },
  {
    id: 9,
    name: "Bermuda Golfe Pro",
    category: "Golfe Class",
    price: 199.90,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=2070&auto=format&fit=crop",
    isNew: false
  },
  {
    id: 10,
    name: "Conjunto Linho Summer",
    category: "Looks",
    price: 489.90,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 11,
    name: "Relógio Heritage Gold",
    category: "Acessórios",
    price: 1290.00,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1999&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 12,
    name: "Jaqueta Bomber Minimalist",
    category: "Looks",
    price: 389.90,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop",
    isNew: false
  }
];

const CATEGORIES = ["Todos", "Looks", "Acessórios", "Golfe Class"];

function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Todos") return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-brand-bg">
      <Header 
        onCategoryChange={setActiveCategory} 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <main>
        <Hero />
        
        <About />

        {/* Catalog Section */}
        <ExclusiveGroup />

        <section id="catalogo" className="py-24">
          <div className="container mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-brand-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Catálogo Digital</span>
              <h2 className="text-4xl md:text-5xl font-heading text-brand-brown mb-6 italic text-balance">Explore Nossas Curadorias</h2>
              <div className="w-24 h-[2px] bg-brand-gold mx-auto"></div>
            </motion.div>

            <CategoryFilter 
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onSelect={setSelectedProduct}
                    onAddToCart={addToCart}
                  />
                ))}
              </AnimatePresence>
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-brand-brown/60 font-body italic">
                  Nenhum produto encontrado nesta categoria no momento.
                </p>
              </div>
            )}
          </div>
        </section>

        <SocialProof />
        
        <InstagramGallery />
      </main>

      <Footer />

      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
}

export default App;
