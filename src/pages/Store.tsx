import { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Filter, X, ChevronDown, Heart, Check } from 'lucide-react';

interface StoreProps {
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  addToCart: (product: Product) => void;
}

export default function Store({ wishlist, toggleWishlist, addToCart }: StoreProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [activeColor, setActiveColor] = useState<string>('ALL');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [added, setAdded] = useState(false);

  const categories = ['ALL', 'PHONE', 'AUDIO', 'WEARABLES', 'CLOTHING', 'LEATHER', 'DRESSES', 'JEWELRY'];
  const colors = ['ALL', 'WHITE', 'BLACK'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const categoryMatch = activeCategory === 'ALL' || product.category.toUpperCase() === activeCategory;
      const colorMatch = activeColor === 'ALL' || product.color.toUpperCase() === activeColor;
      return categoryMatch && colorMatch;
    });
  }, [activeCategory, activeColor]);

  const isInWishlist = (id: string) => wishlist.some(p => p.id === id);

  const handleQuickAdd = (product: Product) => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="mb-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">THE STORE</h1>
            <p className="font-dot text-xs text-brand-gray tracking-widest mt-4">FILTERING {filteredProducts.length} PRODUCTS</p>
          </div>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center space-x-2 border border-black px-4 py-2 text-xs font-dot hover:bg-black hover:text-white transition-all md:hidden"
          >
            <Filter size={14} />
            <span>FILTERS</span>
          </button>
        </div>

        {/* Desktop Filter Bar */}
        <div className="hidden md:flex items-center space-x-12 border-b border-black/5 pb-6">
          <div className="space-y-2">
            <span className="text-[10px] font-dot text-brand-gray tracking-widest uppercase">Category</span>
            <div className="flex space-x-6">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-dot font-medium tracking-widest transition-colors ${
                    activeCategory === cat ? 'text-brand-red' : 'text-brand-black hover:text-brand-red'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-8 w-px bg-black/10" />

          <div className="space-y-2">
            <span className="text-[10px] font-dot text-brand-gray tracking-widest uppercase">Color</span>
            <div className="flex space-x-6">
              {colors.map(color => (
                <button 
                  key={color} 
                  onClick={() => setActiveColor(color)}
                  className={`text-xs font-dot font-medium tracking-widest transition-colors ${
                    activeColor === color ? 'text-brand-red' : 'text-brand-black hover:text-brand-red'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Filters */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-b border-black/5 mb-8"
          >
             <div className="py-6 space-y-8">
                <div className="space-y-4">
                  <span className="text-[10px] font-dot text-brand-gray tracking-widest uppercase">Category</span>
                  <div className="flex flex-wrap gap-4">
                    {categories.map(cat => (
                      <button 
                        key={cat} 
                        onClick={() => setActiveCategory(cat)}
                        className={`text-xs font-dot px-3 py-2 border ${activeCategory === cat ? 'border-black bg-black text-white' : 'border-black/10'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-dot text-brand-gray tracking-widest uppercase">Color</span>
                  <div className="flex space-x-4">
                    {colors.map(color => (
                      <button 
                        key={color} 
                        onClick={() => setActiveColor(color)}
                        className={`text-xs font-dot px-3 py-2 border ${activeColor === color ? 'border-black bg-black text-white' : 'border-black/10'}`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {filteredProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group"
          >
            <div className="relative aspect-square bg-gray-50 overflow-hidden border border-black/5">
              <Link to={`/product/${product.id}`} className="block w-full h-full">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <div className="absolute top-4 right-4 flex flex-col space-y-2">
                <motion.button 
                  whileTap={{ scale: 0.8 }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  className={`p-2 rounded-full border bg-white transition-all duration-300 shadow-sm ${
                    isInWishlist(product.id) 
                      ? 'border-brand-red text-brand-red' 
                      : 'border-black/5 text-brand-black hover:border-black/20'
                  }`}
                >
                  <motion.div
                    key={isInWishlist(product.id) ? 'active' : 'inactive'}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <Heart size={14} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                  </motion.div>
                </motion.button>
                <div className={`w-3 h-3 mx-auto rounded-full ${product.color === 'White' ? 'bg-white border border-black/10' : 'bg-black'}`} />
              </div>

              {/* Quick View Button */}
              <button 
                onClick={() => setQuickViewProduct(product)}
                className="absolute bottom-4 left-4 right-4 py-2 bg-white/90 backdrop-blur-md border border-black/10 text-[10px] font-dot tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
              >
                QUICK VIEW
              </button>
            </div>
            <div className="mt-6">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold tracking-tight uppercase leading-none">{product.name}</h3>
                <span className="font-medium text-sm">${product.price}</span>
              </div>
              <p className="text-[10px] text-brand-gray font-dot mb-4 uppercase tracking-[0.2em]">{product.category}</p>
              <Link 
                to={`/product/${product.id}`}
                className="w-full py-3 border border-black flex items-center justify-center text-[10px] font-dot tracking-widest hover:bg-black hover:text-white transition-colors"
              >
                VIEW TECHNICAL SPEC
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white border border-black/10 overflow-hidden flex flex-col md:flex-row shadow-2xl"
            >
              <button 
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-6 right-6 z-10 p-2 hover:bg-black hover:text-white transition-colors rounded-full"
              >
                <X size={20} />
              </button>

              <div className="md:w-1/2 aspect-square md:aspect-auto h-64 md:h-auto bg-gray-50 overflow-hidden">
                <img 
                  src={quickViewProduct.image} 
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="mb-8">
                    <span className="font-dot text-[10px] tracking-widest text-brand-gray mb-2 block uppercase">{quickViewProduct.category}</span>
                    <h2 className="text-4xl font-bold tracking-tighter uppercase mb-2">{quickViewProduct.name}</h2>
                    <p className="text-xl font-medium">${quickViewProduct.price}</p>
                  </div>

                  <p className="text-brand-gray text-sm leading-relaxed mb-8">
                    {quickViewProduct.description}
                  </p>

                  <div className="space-y-6 mb-12">
                    <h4 className="font-dot text-[10px] tracking-widest uppercase">Specifications</h4>
                    <ul className="space-y-3">
                      {quickViewProduct.features.slice(0, 3).map(feature => (
                        <li key={feature} className="flex items-center text-xs text-brand-black border-b border-black/5 pb-2">
                          <div className="w-1 h-1 bg-brand-red rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col space-y-3">
                  <button 
                    onClick={() => handleQuickAdd(quickViewProduct)}
                    disabled={added}
                    className={`w-full py-4 font-dot text-xs tracking-[0.2em] transition-all flex items-center justify-center ${
                      added ? 'bg-green-500 text-white' : 'bg-black text-white hover:bg-brand-gray'
                    }`}
                  >
                    {added ? <><Check size={16} className="mr-2" /> ADDED</> : 'ADD TO BAG'}
                  </button>
                  <Link 
                    to={`/product/${quickViewProduct.id}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="w-full py-4 border border-black text-xs font-dot tracking-[0.2em] text-center hover:bg-black hover:text-white transition-all"
                  >
                    FULL PRODUCT PAGE
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
