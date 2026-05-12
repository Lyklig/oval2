import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ShoppingBag, ArrowRight, HeartOff } from 'lucide-react';
import { Link } from 'react-router-dom';

interface WishlistProps {
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  addToCart: (product: Product) => void;
}

export default function Wishlist({ wishlist, toggleWishlist, addToCart }: WishlistProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tighter uppercase mb-12">YOUR WISHLIST</h1>

      {wishlist.length === 0 ? (
        <div className="py-24 text-center border border-dashed border-black/10">
          <p className="font-dot text-brand-gray mb-8 uppercase tracking-widest">YOUR WISHLIST IS EMPTY</p>
          <Link to="/store" className="btn-primary">EXPLORE THE STORE</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {wishlist.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                className="group relative border border-black/5 p-4 bg-white"
              >
                <Link to={`/product/${product.id}`} className="block relative aspect-square bg-gray-50 overflow-hidden mb-6">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold tracking-tight uppercase leading-none">{product.name}</h3>
                  <span className="font-medium text-sm">${product.price}</span>
                </div>
                <p className="text-[10px] text-brand-gray font-dot mb-6 uppercase tracking-[0.2em]">{product.category}</p>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => {
                      addToCart(product);
                      toggleWishlist(product);
                    }}
                    className="flex-grow py-3 bg-black text-white text-[10px] font-dot tracking-widest hover:bg-brand-gray flex items-center justify-center transition-colors"
                  >
                    MOVE TO BAG
                  </button>
                  <button 
                    onClick={() => toggleWishlist(product)}
                    className="aspect-square w-12 border border-black/10 flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors text-brand-gray"
                    title="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
