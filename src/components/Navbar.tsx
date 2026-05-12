import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Dot, Heart, Radio, Search as SearchIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../constants';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
}

export default function Navbar({ cartCount, wishlistCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const searchResults = searchQuery.length > 1 
    ? PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location]);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md border-bottom border-black/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <div className="relative">
            <span className="text-xl font-bold tracking-tighter uppercase font-dot">OVAL</span>
            <div className="absolute -right-2 -top-1">
              <div className="w-1 h-1 bg-brand-red rounded-full" />
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-12">
          {['Store', 'Phone', 'Audio', 'Apparel', 'Jewelry'].map((item) => (
            <Link 
              key={item}
              to="/store" 
              className="text-xs font-dot font-medium tracking-widest hover:text-brand-gray transition-colors"
            >
              {item}
            </Link>
          ))}
          <Link 
            to="/" 
            className="flex items-center text-xs font-dot font-medium tracking-widest text-brand-red"
          >
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center"
            >
              <Radio size={14} className="mr-2" /> LIVE
            </motion.div>
          </Link>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <SearchIcon size={20} strokeWidth={1.5} />
          </button>
          <Link to="/wishlist" className="relative group p-2">
            <motion.div 
               key={wishlistCount}
               initial={wishlistCount > 0 ? { scale: 0.8 } : {}}
               animate={wishlistCount > 0 ? { scale: [1, 1.4, 1] } : {}}
               transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Heart size={20} strokeWidth={1.5} className={wishlistCount > 0 ? 'fill-brand-red stroke-brand-red' : ''} />
            </motion.div>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-black text-white text-[10px] flex items-center justify-center rounded-full font-dot">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative group p-2">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-brand-black text-white text-[10px] flex items-center justify-center rounded-full font-dot">
                {cartCount}
              </span>
            )}
          </Link>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col"
          >
            <div className="max-w-7xl mx-auto px-6 w-full py-12 flex flex-col h-full">
              <div className="flex justify-between items-center mb-12">
                <span className="text-xl font-bold tracking-tighter uppercase font-dot">SEARCH</span>
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="p-3 border border-black rounded-full hover:bg-black hover:text-white transition-all shadow-sm"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="relative">
                <input 
                  autoFocus
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="START TYPING..." 
                  className="w-full text-4xl md:text-7xl font-bold tracking-tighter uppercase focus:outline-none border-b-4 border-black pb-4"
                />
                <div className="absolute right-0 bottom-4 font-dot text-xs text-brand-gray tracking-widest">
                  {searchResults.length} RESULTS
                </div>
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-y-auto pb-12">
                {searchResults.map(product => (
                  <Link 
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="flex space-x-6 items-center p-4 border border-black/5 hover:border-black transition-all group"
                  >
                    <div className="w-20 h-20 bg-gray-50 flex-shrink-0">
                      <img src={product.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt={product.name} referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold tracking-tight uppercase leading-none">{product.name}</h4>
                      <p className="text-[10px] font-dot text-brand-gray mt-2 tracking-widest uppercase">{product.category}</p>
                    </div>
                  </Link>
                ))}
                
                {searchQuery.length > 1 && searchResults.length === 0 && (
                  <div className="col-span-full py-12 text-center border border-dashed border-black/10">
                    <p className="font-dot text-brand-gray uppercase tracking-widest">NO PRODUCTS FOUND MATCHING "{searchQuery}"</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-bottom border-black/5 h-screen overflow-hidden"
          >
            <div className="flex flex-col p-12 space-y-8">
              {['Store', 'Phone', 'Audio', 'Apparel', 'Jewelry'].map((item) => (
                <Link 
                  key={item}
                  to="/store" 
                  className="text-3xl font-dot font-bold tracking-tighter uppercase"
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
