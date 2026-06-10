import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Star, ShoppingBag, Truck, ShieldCheck, Zap, Heart, Share2, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const { addToCart } = useShop();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
        // Fetch related by category
        if (data.category) {
          const rel = await axios.get(`/api/products?category=${data.category}`);
          setRelatedProducts(rel.data.filter(p => (p._id || p.id) !== (data._id || data.id)).slice(0, 4));
        }
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
    toast.success(`${qty}x ${product.name} added to cart!`, { icon: '🛒' });
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/checkout');
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 font-medium animate-pulse">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      <div className="container mx-auto px-4 py-6 md:py-10 max-w-7xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-indigo-500 transition-colors font-medium">Home</Link>
          <span>/</span>
          <span className="hover:text-indigo-500 cursor-pointer" onClick={() => navigate(`/?category=${product.category}`)}>
            {product.category}
          </span>
          <span>/</span>
          <span className="text-gray-600 dark:text-gray-300 line-clamp-1">{product.name}</span>
        </nav>

        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-500 transition-colors mb-8 font-semibold text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Products
        </Link>

        {/* Main Product Section */}
        <div className="bg-white dark:bg-[#1a1a1f] rounded-3xl p-5 md:p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-gray-800 mb-10">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">

            {/* ---- Image ---- */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden p-6 md:p-10 flex items-center justify-center aspect-square border border-gray-100 dark:border-gray-800">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="object-contain w-full h-full hover:scale-105 transition-transform duration-700 drop-shadow-2xl"
                  onError={(e) => {
                    e.target.src = `https://placehold.co/500x500/1e1e3f/818cf8?text=${encodeURIComponent(
                      (product.name || 'Product').split(' ').slice(0, 2).join('+')
                    )}`;
                  }}
                />
              </div>
              {/* Wishlist button overlay */}
              <button
                onClick={() => { setWished(!wished); toast.success(wished ? 'Removed from wishlist' : 'Added to wishlist ❤️'); }}
                className="absolute top-4 right-4 w-11 h-11 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95"
              >
                <Heart className={`w-5 h-5 transition-colors ${wished ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              </button>
            </motion.div>

            {/* ---- Info ---- */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-extrabold text-indigo-500 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating row */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{product.rating}</span>
                <span className="text-sm text-gray-400">/ 5.0</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-black text-gray-900 dark:text-white">
                  ₹{parseInt(product.price || 0).toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-green-500 font-semibold bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full">
                  In Stock
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 text-base">
                {product.description}
              </p>

              {/* Quantity selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Quantity:</span>
                <div className="flex items-center border-2 border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-11 h-11 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-bold text-lg transition-colors active:scale-90"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-extrabold text-lg select-none">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-11 h-11 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-bold text-lg transition-colors active:scale-90"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-400 font-medium">
                  Total: <span className="font-black text-gray-900 dark:text-white">₹{(parseInt(product.price || 0) * qty).toLocaleString('en-IN')}</span>
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <motion.button
                  onClick={handleAddToCart}
                  whileTap={{ scale: 0.97 }}
                  className={`flex-1 h-14 flex items-center justify-center gap-2.5 font-bold text-base rounded-2xl transition-all duration-300 shadow-lg ${
                    addedAnimation
                      ? 'bg-green-500 text-white shadow-green-500/30'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/30'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {addedAnimation ? (
                      <motion.span key="added" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" /> Added to Cart!
                      </motion.span>
                    ) : (
                      <motion.span key="add" className="flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5" /> Add to Cart
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                <motion.button
                  onClick={handleBuyNow}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 h-14 flex items-center justify-center gap-2.5 font-bold text-base rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-all"
                >
                  <Zap className="w-5 h-5" />
                  Buy Now
                </motion.button>

                <button
                  onClick={handleShare}
                  className="w-14 h-14 flex items-center justify-center rounded-2xl border-2 border-gray-200 dark:border-gray-700 text-gray-500 hover:border-indigo-400 hover:text-indigo-500 transition-all hover:scale-105 active:scale-95"
                  title="Share"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: <Truck className="w-4 h-4 text-indigo-500" />, text: 'Free Shipping' },
                  { icon: <ShieldCheck className="w-4 h-4 text-green-500" />, text: 'Secure Checkout' },
                  { icon: <CheckCircle2 className="w-4 h-4 text-blue-500" />, text: '2 Year Warranty' },
                  { icon: <Zap className="w-4 h-4 text-yellow-500" />, text: 'Express Delivery' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 px-3 py-2.5 rounded-xl">
                    {item.icon}
                    {item.text}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-extrabold mb-6 text-gray-900 dark:text-white">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((p) => (
                <motion.div key={p._id || p.id} whileHover={{ y: -6 }} className="h-full">
                  <Link
                    to={`/product/${p._id || p.id}`}
                    className="group flex flex-col h-full bg-white dark:bg-[#1a1a1f] rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-300"
                  >
                    <div className="bg-gray-50 dark:bg-gray-900 p-5 aspect-square flex items-center justify-center">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = `https://placehold.co/300x300/1e1e3f/818cf8?text=${encodeURIComponent(
                            p.name.split(' ').slice(0, 2).join('+')
                          )}`;
                        }}
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <p className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-1">{p.category}</p>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-2 mb-2 group-hover:text-indigo-500 transition-colors flex-1">
                        {p.name}
                      </h4>
                      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100 dark:border-gray-800">
                        <p className="font-black text-gray-900 dark:text-white">${parseFloat(p.price).toFixed(2)}</p>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-bold text-gray-600 dark:text-gray-400">{p.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
