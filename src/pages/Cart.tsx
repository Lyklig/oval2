import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CartProps {
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
}

export default function Cart({ cart, removeFromCart, updateQuantity }: CartProps) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tighter uppercase mb-12">YOUR BAG</h1>

      {cart.length === 0 ? (
        <div className="py-24 text-center border border-dashed border-black/10">
          <p className="font-dot text-brand-gray mb-8">YOUR BAG IS EMPTY</p>
          <Link to="/store" className="btn-primary">START SHOPPING</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence>
              {cart.map(item => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex border-b border-black/5 pb-8"
                >
                  <div className="w-24 h-24 sm:w-40 sm:h-40 bg-gray-50 border border-black/5 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  </div>
                  <div className="ml-6 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="text-xl font-bold uppercase tracking-tight">{item.name}</h3>
                        <span className="font-medium">${item.price}</span>
                      </div>
                      <p className="text-xs text-brand-gray font-dot mt-1 uppercase">{item.category}</p>
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      <div className="flex items-center border border-black/10">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 hover:bg-gray-50 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-4 font-dot text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 hover:bg-gray-50 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-brand-gray hover:text-brand-red p-2"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="bg-gray-50 p-8 border border-black/5 h-fit sticky top-24">
            <h2 className="font-dot text-xs tracking-widest mb-8">SUMMARY</h2>
            <div className="space-y-4 mb-8 text-sm">
              <div className="flex justify-between">
                <span className="text-brand-gray uppercase">Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-gray uppercase">Shipping</span>
                <span>FREE</span>
              </div>
              <div className="border-t border-black/5 pt-4 flex justify-between font-bold text-lg uppercase tracking-tight">
                <span>Total</span>
                <span>${subtotal}</span>
              </div>
            </div>
            <button className="w-full py-4 bg-black text-white text-xs font-dot tracking-widest hover:bg-brand-gray flex items-center justify-center">
              CHECKOUT <ArrowRight size={14} className="ml-2" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
