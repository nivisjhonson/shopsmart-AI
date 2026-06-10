import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const ProductCard = ({ product }) => {
  const { addToCart } = useShop();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`Added to cart! 🛒`, {
      style: { background: '#1e1e2a', color: '#fff', borderRadius: '14px' }
    });
  };

  return (
    <motion.div variants={cardVariants} whileHover={{ y: -8 }} className="h-full">
      <div className="group relative bg-white dark:bg-[#1a1a1f] border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-400 h-full flex flex-col">

        {/* Image area */}
        <Link to={`/product/${product._id}`} className="block">
          <div className="relative overflow-hidden bg-white aspect-square">
            <motion.img
              src={product.image}
              alt={product.name}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full object-contain p-5"
              onError={(e) => {
                e.target.src = `https://placehold.co/400x400/1e1e3f/818cf8?text=${encodeURIComponent(
                  product.name.split(' ').slice(0, 2).join('+')
                )}`;
              }}
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/5 transition-all duration-300" />

            {/* Rating badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-white dark:bg-gray-900 px-2.5 py-1.5 rounded-full shadow-md text-xs font-bold text-gray-800 dark:text-white">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              {product.rating}
            </div>

            {/* Quick action buttons - slide in on hover */}
            <div className="absolute bottom-3 right-3 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
              <button
                onClick={handleAddToCart}
                title="Add to Cart"
                className="w-10 h-10 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 hover:scale-110 active:scale-95 transition-all"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
              <button
                title="View Details"
                onClick={(e) => { e.stopPropagation(); navigate(`/product/${product._id}`); }}
                className="w-10 h-10 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-110 active:scale-95 transition-all"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Link>

        {/* Card content */}
        <div className="p-5 flex flex-col flex-1">
          <span className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-1.5">
            {product.category}
          </span>
          <Link to={`/product/${product._id}`}>
            <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug mb-3 line-clamp-2 hover:text-indigo-500 transition-colors duration-200 flex-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xl font-black text-gray-900 dark:text-white">
              ₹{parseInt(product.price).toLocaleString('en-IN')}
            </span>
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold px-3 py-2 rounded-full transition-all duration-200 shadow-md hover:shadow-indigo-500/30"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
