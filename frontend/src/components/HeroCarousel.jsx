import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingCart, Eye, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useShop } from '../context/ShopContext';
import toast from 'react-hot-toast';

const gradients = [
  'from-blue-900 via-indigo-900 to-violet-900',
  'from-slate-900 via-gray-900 to-zinc-900',
  'from-purple-900 via-fuchsia-900 to-pink-900',
];

const HeroCarousel = () => {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useShop();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get('/api/products');
        // Take first 3 products as featured
        const featured = data.slice(0, 3).map((p, i) => ({
          ...p,
          gradient: gradients[i % gradients.length],
        }));
        setSlides(featured);
      } catch (err) {
        console.error('Failed to load featured products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const next = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prev = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [slides.length, next]);

  const handleAddToCart = (e, slide) => {
    e.preventDefault();
    addToCart(slide, 1);
    toast.success(`${slide.name} added to cart!`, { icon: '🛒' });
  };

  if (loading || slides.length === 0) {
    return (
      <div className="w-full h-[55vh] md:h-[70vh] lg:h-[80vh] rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-900 mb-12 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-indigo-300 font-semibold text-lg">Loading featured products...</p>
        </div>
      </div>
    );
  }

  const slide = slides[current];

  return (
    <div className="relative w-full h-[55vh] md:h-[70vh] lg:h-[80vh] overflow-hidden rounded-3xl group mb-12 shadow-2xl shadow-indigo-900/30">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full"
        >
          {/* BG gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />

          {/* Animated blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"
            />
          </div>

          {/* Grid layout: text left, image right */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-6 md:px-10 lg:px-16 grid md:grid-cols-2 gap-6 items-center h-full">
              
              {/* Left: Content */}
              <div className="text-white z-10 order-2 md:order-1 flex flex-col justify-center">
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-2 mb-4"
                >
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-indigo-500/30 backdrop-blur-md rounded-full text-sm font-bold text-indigo-200 uppercase tracking-widest border border-indigo-400/30">
                    <Zap className="w-3.5 h-3.5" />
                    Featured
                  </span>
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-white/70 uppercase tracking-widest border border-white/10">
                    {slide.category}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-4 leading-tight"
                >
                  {slide.name}
                </motion.h1>

                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm md:text-base text-gray-300 mb-4 font-light line-clamp-2 max-w-lg"
                >
                  {slide.description}
                </motion.p>

                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <span className="text-2xl md:text-3xl font-black text-white">₹{parseInt(slide.price).toLocaleString('en-IN')}</span>
                  <div className="flex items-center gap-1 px-2 py-1 bg-yellow-400/20 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-bold text-yellow-300">{slide.rating}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-3"
                >
                  <Link
                    to={`/product/${slide._id || slide.id}`}
                    className="flex items-center gap-2 bg-white text-black px-5 py-3 rounded-full font-bold text-sm hover:bg-indigo-500 hover:text-white transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    <Eye className="w-4 h-4" />
                    View Details
                  </Link>
                  <button
                    onClick={(e) => handleAddToCart(e, slide)}
                    className="flex items-center gap-2 bg-indigo-500/30 backdrop-blur-md border border-indigo-400/50 text-white px-5 py-3 rounded-full font-bold text-sm hover:bg-indigo-500 transition-all duration-300 hover:scale-105"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </motion.div>
              </div>

              {/* Right: Product Image */}
              <motion.div
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="order-1 md:order-2 flex items-center justify-center h-48 md:h-full"
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative"
                >
                  {/* Glow behind image */}
                  <div className="absolute inset-0 bg-indigo-400/20 rounded-full blur-2xl scale-110" />
                  <img
                    src={slide.image}
                    alt={slide.name}
                    className="relative w-40 h-40 md:w-64 md:h-64 lg:w-80 lg:h-80 object-contain drop-shadow-2xl filter brightness-105"
                    onError={(e) => {
                      e.target.src = `https://placehold.co/400x400/1e1e3f/818cf8?text=${encodeURIComponent(slide.name.split(' ').slice(0, 2).join(' '))}`;
                    }}
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev / Next arrows - always visible on mobile, hover on desktop */}
      <button
        onClick={prev}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 backdrop-blur-md text-white p-2.5 md:p-3 rounded-full md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 z-20 border border-white/10"
        aria-label="Previous"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 backdrop-blur-md text-white p-2.5 md:p-3 rounded-full md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 z-20 border border-white/10"
        aria-label="Next"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`rounded-full transition-all duration-400 ${
              current === idx
                ? 'w-8 h-2.5 bg-indigo-400 shadow-lg shadow-indigo-400/60'
                : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
