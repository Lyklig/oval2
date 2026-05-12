import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Minus, Check, Heart, Twitter, Facebook, Link as LinkIcon, Share2, Search, Star } from 'lucide-react';
import { useState, useRef, CSSProperties, MouseEvent } from 'react';

const REVIEWS = [
  {
    id: 1,
    author: "ELIAS V.",
    rating: 5,
    date: "2024-03-12",
    content: "The attention to detail in the packaging alone is insane. The product itself feels like it's from 10 years in the future. Engineering at its finest.",
  },
  {
    id: 2,
    author: "MARCUS L.",
    rating: 4,
    date: "2024-03-05",
    content: "Extremely clean design. Software integration is seamless. Only minor gripe is the finger-print magnet finish, but it's worth it for the performance.",
  },
  {
    id: 3,
    author: "SARAH K.",
    rating: 5,
    date: "2024-02-28",
    content: "Finally, something that doesn't look like everything else. Brutalist aesthetic at its peak. The sound profile is incredibly wide.",
  },
];

interface ProductDetailProps {
  addToCart: (product: Product) => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
}

export default function ProductDetail({ addToCart, wishlist, toggleWishlist }: ProductDetailProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  const [added, setAdded] = useState(false);
  const [mainImage, setMainImage] = useState(product.image);
  const [zoomStyle, setZoomStyle] = useState<CSSProperties>({});
  const [isZoomed, setIsZoomed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  if (!product) return <div>Product not found</div>;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: isZoomed ? 'scale(3)' : 'scale(1.5)',
    });
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomStyle({
      transformOrigin: 'center',
      transform: 'scale(1)',
    });
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  const isInWishlist = wishlist.some(p => p.id === product.id);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-xs font-dot mb-12 hover:text-brand-gray"
      >
        <ArrowLeft size={14} className="mr-2" /> BACK
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Product Images */}
        <div className="space-y-4">
          <motion.div 
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={mainImage}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={toggleZoom}
            className={`aspect-square bg-gray-50 border border-black/5 overflow-hidden relative group transition-all duration-300 ${
              isZoomed ? 'cursor-zoom-out ring-1 ring-black' : 'cursor-zoom-in'
            }`}
          >
            <img 
              src={mainImage} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-200 ease-out"
              style={zoomStyle}
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
              <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 text-[8px] font-dot tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity uppercase border border-black/5">
                {isZoomed ? 'CLICK TO RESET' : 'CLICK TO ENLARGE / HOVER TO EXPLORE'}
              </div>
              {!isZoomed && (
                <div className="bg-black text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Search size={12} />
                </div>
              )}
            </div>
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {[product.image, product.image, product.image, product.image].map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setMainImage(img)}
                className={`aspect-square bg-gray-50 border overflow-hidden group transition-all ${
                  mainImage === img && idx === 0 ? 'border-black' : 'border-black/5'
                }`}
              >
                <img 
                  src={img} 
                  alt={`${product.name} alternate view ${idx + 1}`}
                  className={`w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ${
                    mainImage === img && idx === 0 ? 'grayscale-0 opacity-100' : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="font-dot text-[10px] tracking-widest text-brand-gray mb-2 block uppercase">{product.category}</span>
            <h1 className="text-5xl font-bold tracking-tighter uppercase mb-4">{product.name}</h1>
            <p className="text-2xl font-medium">${product.price}</p>
          </div>

          <p className="text-brand-gray leading-relaxed mb-12 max-w-md">
            {product.description}
          </p>

          <div className="space-y-12">
            <div>
              <h4 className="font-dot text-xs tracking-widest mb-4">SPECIFICATIONS</h4>
              <ul className="space-y-4">
                {product.features.map(feature => (
                  <li key={feature} className="flex items-center text-sm border-b border-black/5 pb-2">
                    <div className="w-1 h-1 bg-brand-red rounded-full mr-4" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-dot text-xs tracking-widest mb-4">COLOR</h4>
              <div className="flex space-x-3">
                <div className={`w-8 h-8 rounded-full border ${product.color === 'White' ? 'bg-white border-black ring-2 ring-offset-2 ring-black' : 'bg-white border-black/10'}`} />
                <div className={`w-8 h-8 rounded-full border ${product.color === 'Black' ? 'bg-black border-black ring-2 ring-offset-2 ring-black' : 'bg-black border-black/10'}`} />
              </div>
            </div>

            <div className="flex space-x-4">
              <button 
                onClick={handleAdd}
                disabled={added}
                className={`flex-grow py-5 font-dot text-sm tracking-[0.2em] transition-all flex items-center justify-center ${
                  added ? 'bg-green-500 text-white' : 'bg-black text-white hover:bg-brand-gray'
                }`}
              >
                {added ? (
                  <>
                    <Check size={16} className="mr-2" /> ADDED TO BAG
                  </>
                ) : 'ADD TO BAG'}
              </button>
              <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleWishlist(product)}
                className={`aspect-square w-16 border flex items-center justify-center transition-all shadow-sm ${
                  isInWishlist ? 'border-brand-red text-brand-red bg-brand-red/5' : 'border-black hover:bg-black hover:text-white'
                }`}
              >
                <motion.div
                  key={isInWishlist ? 'active' : 'inactive'}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                >
                  <Heart size={20} className={isInWishlist ? 'fill-current' : ''} />
                </motion.div>
              </motion.button>
            </div>

            {/* Social Sharing */}
            <div className="pt-8 border-t border-black/5">
              <h4 className="font-dot text-[10px] tracking-widest mb-4 text-brand-gray uppercase">Share this product</h4>
              <div className="flex space-x-4">
                <button className="p-3 border border-black/5 hover:border-black transition-colors rounded-full" title="Share on Twitter">
                  <Twitter size={16} strokeWidth={1.5} />
                </button>
                <button className="p-3 border border-black/5 hover:border-black transition-colors rounded-full" title="Share on Facebook">
                  <Facebook size={16} strokeWidth={1.5} />
                </button>
                <button className="p-3 border border-black/5 hover:border-black transition-colors rounded-full" title="Copy Link">
                  <LinkIcon size={16} strokeWidth={1.5} />
                </button>
                <button className="p-3 border border-black/5 hover:border-black transition-colors rounded-full" title="More Options">
                  <Share2 size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-32 pt-24 border-t border-black/5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <h4 className="font-dot text-xs tracking-[0.4em] mb-4 text-brand-red uppercase">Community Feedback</h4>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.8]">
              Verified <br /> <span className="text-brand-gray/20">Responses</span>
            </h2>
          </div>
          <div className="flex items-center space-x-6 text-sm font-dot">
            <div className="flex text-brand-black">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="tracking-widest">4.8 / 5.0 RATING</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {REVIEWS.map((review) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 border border-black/5 bg-white relative group"
            >
              <div className="absolute top-0 right-0 p-4 font-dot text-[10px] text-brand-gray opacity-20 group-hover:opacity-100 transition-opacity">
                {review.date}
              </div>
              <div className="flex mb-6 text-brand-red">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={10} 
                    fill={i < review.rating ? "currentColor" : "none"} 
                    stroke={i < review.rating ? "none" : "currentColor"}
                    className="mr-1"
                  />
                ))}
              </div>
              <p className="text-brand-black text-sm leading-relaxed mb-8 font-medium">
                "{review.content}"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
                <span className="font-dot text-[10px] tracking-widest text-brand-gray uppercase">
                  {review.author}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-12 border border-black/5 bg-gray-50 flex flex-col items-center text-center">
          <h3 className="text-xl font-bold tracking-tight uppercase mb-4">WANT TO SHARE YOUR EXPERIENCE?</h3>
          <p className="text-brand-gray text-sm mb-8 max-w-sm">
            Join the collective. Your feedback helps us push the boundaries of technical design.
          </p>
          <button className="px-8 py-4 border border-black font-dot text-xs tracking-widest hover:bg-black hover:text-white transition-all uppercase">
            Write a review
          </button>
        </div>
      </div>
    </motion.div>
  );
}
