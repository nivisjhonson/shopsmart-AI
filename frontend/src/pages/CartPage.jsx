import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';

const CartPage = () => {
  const { cart, removeFromCart, addToCart } = useShop();
  const navigate = useNavigate();

  const checkoutHandler = () => {
    navigate('/checkout');
  };

  return (
    <div className="container mx-auto px-4 py-12 pb-24 min-h-[80vh]">
      <h1 className="text-3xl font-extrabold mb-8 flex items-center space-x-3">
        <ShoppingBag className="h-8 w-8 text-indigo-500" />
        <span>Shopping Cart</span>
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-[#1a1a1f] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="bg-gray-100 dark:bg-gray-800/50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
             <ShoppingBag className="h-10 w-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Go ahead and explore top products.</p>
          <Link to="/" className="inline-flex bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full transition-colors">
            Go Back Shopping
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={item._id} 
                className="flex items-center p-4 bg-white dark:bg-[#1a1a1f] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm gap-6"
              >
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl bg-gray-50 dark:bg-gray-900" />
                <div className="flex-1">
                  <Link to={`/product/${item._id}`} className="font-bold text-lg hover:text-indigo-500 transition-colors line-clamp-1 mb-1">
                    {item.name}
                  </Link>
                  <div className="text-indigo-500 font-bold mb-3">₹{item.price.toLocaleString('en-IN')}</div>
                  <div className="flex items-center space-x-4">
                     <select
                        value={item.qty}
                        onChange={(e) => addToCart(item, Number(e.target.value) - item.qty)}
                        className="bg-gray-50 dark:bg-gray-800 border-none rounded-lg px-3 py-1 font-medium focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                      >
                        {[...Array(10).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            Qty: {x + 1}
                          </option>
                        ))}
                      </select>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item._id)}
                  className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors shrink-0"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="bg-white dark:bg-[#1a1a1f] p-6 lg:p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal ({cart.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  ₹{(cart.reduce((acc, item) => acc + item.qty * item.price, 0)).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className="font-medium text-green-500">Free</span>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-800 pt-6 mb-8 flex justify-between items-center text-xl font-extrabold">
               <span>Total</span>
               <span>₹{(cart.reduce((acc, item) => acc + item.qty * item.price, 0)).toLocaleString('en-IN')}</span>
            </div>

            <button
              onClick={checkoutHandler}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
