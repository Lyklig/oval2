import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Radio } from 'lucide-react';
import { PRODUCTS } from '../constants';

const products = PRODUCTS.slice(0, 3);

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-brand-white">
        <div className="absolute inset-0 bg-dot-grid-light opacity-50" />
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <h4 className="font-dot text-xs tracking-[0.4em] mb-4 text-brand-gray">INTRODUCING</h4>
            <h1 className="text-7xl md:text-[10vw] font-bold tracking-tighter leading-[0.8] uppercase flex flex-col items-center">
              <span>PURE</span>
              <span className="text-brand-gray/20">VISION</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <p className="text-sm md:text-base max-w-sm mx-auto mb-12 text-brand-gray leading-relaxed">
              Transparent design meets uncompromising performance. The next step in mobile evolution is here.
            </p>
            
            <div className="flex space-x-4">
              <Link to="/store" className="btn-primary flex items-center group">
                EXPLORE STORE
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Background Image/Shape */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.15, x: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-1/2 h-full pointer-events-none hidden lg:block"
        >
          <div className="w-full h-full border-[100px] border-black rounded-full opacity-5" />
        </motion.div>
      </section>

      {/* Feature Section: Product Showcase */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link to={`/product/${product.id}`} className="block overflow-hidden bg-brand-white border border-black/5 aspect-square relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="font-dot text-[10px] tracking-widest bg-white/80 px-2 py-1">{product.category}</span>
                </div>
              </Link>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">{product.name}</h3>
                  <p className="text-xs text-brand-gray font-dot mt-1">FROM ${product.price}</p>
                </div>
                <button className="w-10 h-10 border border-black/10 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-300">
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* New Section: Apparel & Leather */}
      <section className="py-24 bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
             initial={{ opacity: 0, x: -40 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative aspect-[4/5] bg-gray-100 overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop" 
              alt="Leather Collection"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-dot-grid-light opacity-10 pointer-events-none" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-dot text-xs tracking-[0.4em] mb-4 text-brand-gray uppercase">Lifestyle Collection</h4>
            <h2 className="text-5xl font-bold tracking-tighter uppercase mb-6 leading-none">
              Apparel <br /> & Leather
            </h2>
            <p className="text-brand-gray mb-10 max-w-sm leading-relaxed">
              Crafted from premium materials that age with character. Our collaboration with artisans brings technical precision to classic leather and essential apparel.
            </p>
            <div className="flex space-x-6">
              <Link to="/store" className="text-xs font-dot font-bold tracking-widest border-b-2 border-black pb-1 hover:border-brand-red transition-colors">
                SHOP CLOTHING
              </Link>
              <Link to="/store" className="text-xs font-dot font-bold tracking-widest border-b-2 border-black pb-1 hover:border-brand-red transition-colors">
                SHOP LEATHER
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* New Section: Festival Dresses */}
      <section className="py-24 bg-brand-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="mb-6 md:mb-0">
              <h4 className="font-dot text-xs tracking-[0.4em] mb-4 text-brand-gray uppercase">Limited Edition</h4>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">FESTIVAL<br/><span className="text-brand-gray/30">DRESSES</span></h2>
            </div>
            <Link to="/store" className="btn-outline font-dot text-[10px] tracking-widest">VIEW ALL DRESSES</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="relative aspect-video group overflow-hidden bg-gray-100"
            >
              <img 
                src="https://images.unsplash.com/photo-1515377666659-dc1fedf2662c?q=80&w=800&auto=format&fit=crop" 
                alt="Festival Dress" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-white text-2xl font-bold uppercase tracking-tight">Silk Ethereal</h3>
              </div>
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               viewport={{ once: true }}
               className="relative aspect-video group overflow-hidden bg-gray-100"
            >
              <img 
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop" 
                alt="Festival Dress" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-white text-2xl font-bold uppercase tracking-tight">Midnight Structural</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Shopping Section */}
      <section className="py-24 bg-black overflow-hidden relative border-y border-white/5">
        <div className="absolute inset-0 bg-dot-grid opacity-5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Stream Player */}
            <div className="lg:w-2/3">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-brand-red px-3 py-1 rounded-sm text-[10px] font-dot font-bold tracking-widest text-white animate-pulse">
                    <Radio size={12} className="mr-2" /> LIVE
                  </div>
                  <h2 className="text-2xl font-bold tracking-tighter text-white uppercase italic">SPRING DROP UNVEILING</h2>
                </div>
                <div className="text-[10px] font-dot text-brand-gray tracking-widest">
                  <span className="text-white">1,402</span> VIEWERS
                </div>
              </div>

              <div className="relative aspect-video bg-zinc-900 border border-white/10 group cursor-pointer overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=1200&auto=format&fit=crop" 
                  alt="Live Stream" 
                  className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-16 h-16 border-2 border-white rounded-full flex items-center justify-center bg-white/10 backdrop-blur-sm group-hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                   </div>
                </div>
                {/* Overlay UI */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div className="bg-black/80 backdrop-blur-md p-4 border border-white/10 flex items-center space-x-4 max-w-sm">
                    <div className="w-12 h-12 bg-white/10 flex-shrink-0">
                      <img src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="text-[10px] font-dot text-brand-gray mb-1 uppercase">Featured Product</p>
                      <p className="text-sm font-bold text-white uppercase tracking-tight">OVAL PHONE (3)</p>
                    </div>
                    <Link to="/product/phone-3" className="px-4 py-2 bg-white text-black text-[10px] font-dot font-bold">BUY NOW</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Chat & Queue */}
            <div className="lg:w-1/3 flex flex-col h-full">
              <div className="bg-zinc-900/50 border border-white/10 backdrop-blur-md flex flex-col h-[500px]">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                  <h4 className="font-dot text-[10px] tracking-widest text-brand-gray uppercase">Live Interaction</h4>
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                </div>
                
                <div className="flex-grow p-6 space-y-4 overflow-y-auto font-dot text-[10px]">
                  <div className="flex space-x-2">
                    <span className="text-brand-gray tracking-tighter">@user_99</span>
                    <span className="text-white tracking-widest">IS THE TRANSPARENCY REAL GLASS?</span>
                  </div>
                  <div className="flex space-x-2">
                    <span className="text-brand-gray tracking-tighter">@tech_enthusiast</span>
                    <span className="text-white tracking-widest">THAT GLYPH LIGHTING IS INSANE</span>
                  </div>
                  <div className="flex space-x-2">
                    <span className="text-brand-gray tracking-tighter">@minimalist_jane</span>
                    <span className="text-white tracking-widest">COPPED THE EAR (A) ALREADY! 🔥</span>
                  </div>
                  <div className="flex space-x-2">
                    <span className="text-brand-gray tracking-tighter">@moderator</span>
                    <span className="text-brand-red tracking-widest uppercase">USE CODE SPRENG10 FOR 10% OFF LIVE SALES</span>
                  </div>
                  <div className="flex space-x-2 opacity-50">
                    <span className="text-brand-gray tracking-tighter">@guest_402</span>
                    <span className="text-white tracking-widest">HOW LONG IS THE BATTERY LIFE?</span>
                  </div>
                </div>

                <div className="p-4 border-t border-white/10">
                  <input 
                    type="text" 
                    placeholder="SAY SOMETHING..." 
                    className="w-full bg-black/40 border border-white/5 py-3 px-4 text-[10px] font-dot uppercase tracking-widest text-white focus:outline-none focus:border-white/20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jewelry Showcase */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-black/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <h4 className="font-dot text-xs tracking-[0.4em] mb-6 text-brand-red uppercase">Technical Brilliance</h4>
              <h2 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-8 leading-[0.9]">
                Industrial <br /> <span className="text-brand-gray/20">Elegance</span>
              </h2>
              <p className="text-xl text-brand-gray mb-12 max-w-lg leading-relaxed">
                Precision-engineered accessories for the modern minimalist. Titanium, silver, and technical finishes.
              </p>
              <Link to="/store" className="btn-primary inline-block">EXPLORE JEWELRY</Link>
            </div>
            
            <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="aspect-square bg-gray-50 border border-black/5 overflow-hidden"
              >
                <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="aspect-[4/5] bg-gray-50 border border-black/5 overflow-hidden translate-y-12"
              >
                <img src="https://images.unsplash.com/photo-1515562141207-7a88fb0ce33e?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Ethos Section */}
      <section className="py-32 bg-black text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-dot-grid opacity-10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
              DESIGN WITH <span className="text-brand-gray">INTENTION</span>. <br />
              TECH WITH <span className="text-brand-red">SOUL</span>.
            </h2>
            <p className="text-lg text-brand-gray mb-12">
              We believe in removing the barriers between technology and its users. Our transparent design language isn't just about looks—it's about honesty.
            </p>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <span className="block text-3xl font-bold mb-2">99%</span>
                <span className="font-dot text-xs text-brand-gray tracking-widest">TRANSPARENCY</span>
              </div>
              <div>
                <span className="block text-3xl font-bold mb-2">0.0S</span>
                <span className="font-dot text-xs text-brand-gray tracking-widest">LATENCY</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
