import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import HeroCarousel from '../components/HeroCarousel';
import { Loader2, Zap, Search, X, Cpu, Smartphone, Monitor, Headphones, HardDrive, Gamepad2, Watch, SlidersHorizontal } from 'lucide-react';

const categories = [
  { label: 'All', value: '', icon: <SlidersHorizontal className="w-4 h-4" /> },
  { label: 'Computers', value: 'Computers', icon: <Cpu className="w-4 h-4" /> },
  { label: 'Smartphones', value: 'Smartphones', icon: <Smartphone className="w-4 h-4" /> },
  { label: 'Monitors', value: 'Monitors', icon: <Monitor className="w-4 h-4" /> },
  { label: 'Audio', value: 'Audio', icon: <Headphones className="w-4 h-4" /> },
  { label: 'Storage', value: 'Storage', icon: <HardDrive className="w-4 h-4" /> },
  { label: 'Gaming', value: 'Gaming', icon: <Gamepad2 className="w-4 h-4" /> },
  { label: 'Wearables', value: 'Wearables', icon: <Watch className="w-4 h-4" /> },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = '/api/products';
        const params = new URLSearchParams();
        if (keyword) params.append('keyword', keyword);
        if (activeCategory) params.append('category', activeCategory);
        if (params.toString()) url += `?${params.toString()}`;
        const { data } = await axios.get(url);
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, activeCategory]);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    if (keyword) navigate('/');
  };

  const clearFilters = () => {
    setActiveCategory('');
    navigate('/');
  };

  const isFiltered = keyword || activeCategory;

  return (
    <div className="min-h-screen pb-24">
      {/* Hero Carousel — only when no filters active */}
      {!keyword && !activeCategory && (
        <section className="container mx-auto px-4 pt-4">
          <HeroCarousel />
        </section>
      )}

      {/* Category Pills */}
      <section className="container mx-auto px-4 mb-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-3 hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryClick(cat.value)}
              className={`flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 border shrink-0
                ${activeCategory === cat.value && !keyword
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/30 scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-indigo-400 hover:text-indigo-500'
                }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-indigo-500/30">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">
                {keyword
                  ? `Results for "${keyword}"`
                  : activeCategory
                  ? `${activeCategory}`
                  : 'All Products'}
              </h2>
              {!loading && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {products.length} item{products.length !== 1 ? 's' : ''} found
                </p>
              )}
            </div>
          </div>

          {isFiltered && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 font-semibold text-sm hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
            >
              <X className="w-4 h-4" />
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-indigo-500" />
            <p className="text-gray-400 font-medium">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 bg-white dark:bg-[#1a1a1f] rounded-3xl border border-gray-100 dark:border-gray-800"
          >
            <Search className="w-14 h-14 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2 text-gray-700 dark:text-gray-300">No products found</h3>
            <p className="text-gray-400 mb-6">We couldn't find anything matching your search.</p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition-colors"
            >
              Browse All Products
            </button>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6"
          >
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
