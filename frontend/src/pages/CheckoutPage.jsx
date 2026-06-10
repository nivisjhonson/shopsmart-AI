import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Truck, CheckCircle, ChevronRight, Lock, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { cart, removeFromCart } = useShop();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  // Form states
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '', address: '', city: '', zipCode: '', country: ''
  });
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '', expiry: '', cvc: '', nameOnCard: ''
  });

  const cartTotal = cart.reduce((acc, item) => acc + item.qty * item.price, 0);

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      
      // Clear cart
      cart.forEach(item => removeFromCart(item._id));
      
      toast.success('Payment processing successful!');
    }, 2500);
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-8 pb-24 px-4 bg-gray-50 dark:bg-[#0f0f13]">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="max-w-md w-full bg-white dark:bg-[#1a1a1f] p-8 md:p-12 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-gray-800 text-center"
        >
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <CheckCircle className="h-12 w-12 text-green-500" />
            </motion.div>
          </div>
          <h2 className="text-3xl font-extrabold mb-4">Order Confirmed!</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Thank you for shopping with ShopSmart AI. Your order <span className="font-bold text-indigo-500">#ORD-{Math.floor(Math.random() * 1000000)}</span> is currently being processed and will be shipped shortly.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/30"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 pb-24 max-w-6xl">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-8 md:mb-12">Secure Checkout</h1>

      {/* Progress Wizard */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 dark:bg-gray-800 hidden md:block z-0" />
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-500 hidden md:block z-0 transition-all duration-500" 
          style={{ width: step === 1 ? '50%' : '100%' }}
        />
        
        {/* Step 1 */}
        <div className="flex items-center space-x-3 bg-gray-50 dark:bg-[#0f0f13] pr-4 z-10 w-full md:w-auto mb-6 md:mb-0">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-300 ${step >= 1 ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-700'}`}>
            1
          </div>
          <span className={`font-bold ${step >= 1 ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>Shipping</span>
        </div>

        {/* Step 2 */}
        <div className="flex items-center space-x-3 bg-gray-50 dark:bg-[#0f0f13] px-4 z-10 w-full md:w-auto">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-300 ${step >= 2 ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-700'}`}>
            2
          </div>
          <span className={`font-bold ${step >= 2 ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>Payment</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Form Area */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white dark:bg-[#1a1a1f] p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm"
              >
                <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                  <Truck className="h-6 w-6 text-indigo-500" />
                  <h2 className="text-2xl font-bold">Shipping Details</h2>
                </div>
                
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input required type="text" value={shippingAddress.fullName} onChange={e => setShippingAddress({...shippingAddress, fullName: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Address</label>
                    <input required type="text" value={shippingAddress.address} onChange={e => setShippingAddress({...shippingAddress, address: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors" placeholder="123 Shopping Avenue" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">City</label>
                      <input required type="text" value={shippingAddress.city} onChange={e => setShippingAddress({...shippingAddress, city: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors" placeholder="New York" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Zip Code</label>
                      <input required type="text" value={shippingAddress.zipCode} onChange={e => setShippingAddress({...shippingAddress, zipCode: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors" placeholder="10001" />
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black font-bold py-4 rounded-xl mt-8 flex items-center justify-center space-x-2 transition-all hover:bg-gray-800 dark:hover:bg-gray-200">
                    <span>Continue to Payment</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white dark:bg-[#1a1a1f] p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden"
              >
                <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                  <CreditCard className="h-6 w-6 text-indigo-500" />
                  <h2 className="text-2xl font-bold">Payment Method</h2>
                </div>

                <div className="bg-gradient-to-r from-gray-900 to-indigo-900 p-6 rounded-2xl mb-8 relative text-white shadow-xl">
                    <div className="absolute top-4 right-6 flex space-x-2">
                       <div className="w-8 h-8 rounded-full bg-red-500/80 mix-blend-screen" />
                       <div className="w-8 h-8 rounded-full bg-yellow-500/80 mix-blend-screen -ml-4" />
                    </div>
                    <div className="mt-8 text-xl tracking-[0.25em] font-mono mb-4 text-gray-200">
                      {paymentDetails.cardNumber || '**** **** **** ****'}
                    </div>
                    <div className="flex justify-between items-end text-sm uppercase text-gray-400">
                       <div>
                         <div className="text-xs mb-1">Card Holder</div>
                         <div className="font-bold text-white tracking-widest">{paymentDetails.nameOnCard || 'YOUR NAME'}</div>
                       </div>
                       <div>
                         <div className="text-xs mb-1">Expires</div>
                         <div className="font-bold text-white tracking-widest">{paymentDetails.expiry || 'MM/YY'}</div>
                       </div>
                    </div>
                </div>

                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Name on Card</label>
                    <input required type="text" value={paymentDetails.nameOnCard} onChange={e => setPaymentDetails({...paymentDetails, nameOnCard: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Card Number</label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input required type="text" maxLength="19" value={paymentDetails.cardNumber} onChange={e => setPaymentDetails({...paymentDetails, cardNumber: e.target.value.replace(/\W/gi, '').replace(/(.{4})/g, '$1 ').trim()})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors font-mono" placeholder="0000 0000 0000 0000" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                      <input required type="text" maxLength="5" value={paymentDetails.expiry} onChange={e => setPaymentDetails({...paymentDetails, expiry: e.target.value.replace(
                        /[^0-9]/g, '' // To allow only numbers
                        ).replace(
                            /^([2-9])$/g, '0$1' // To handle 3 > 03
                        ).replace(
                            /^(1{1})([3-9]{1})$/g, '0$1/$2' // 13 > 01/3
                        ).replace(
                            /^0{1,}/g, '0' // To handle 00 > 0
                        ).replace(
                            /^([0-1]{1}[0-9]{1})([0-9]{1,2}).*/g, '$1/$2' // To handle 113 > 11/3
                        )})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors" placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">CVC</label>
                      <input required type="password" maxLength="4" value={paymentDetails.cvc} onChange={e => setPaymentDetails({...paymentDetails, cvc: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors" placeholder="123" />
                    </div>
                  </div>
                  
                  <div className="flex space-x-4 mt-8">
                    <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-bold py-4 rounded-xl transition-all hover:bg-gray-200 dark:hover:bg-gray-700">
                      Back
                    </button>
                    <button 
                      type="submit" 
                      disabled={isProcessing}
                      className="w-2/3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-indigo-500/30"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-5 h-5" />
                          <span>Pay ₹{cartTotal.toLocaleString('en-IN')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white dark:bg-[#1a1a1f] p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={item._id} className="flex items-center space-x-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-gray-50 dark:bg-gray-900" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                    <span className="text-gray-500 text-sm">Qty: {item.qty}</span>
                  </div>
                  <div className="font-bold text-sm">₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800 pt-6 space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900 dark:text-white">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className="font-medium text-green-500">Free</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax</span>
                <span className="font-medium text-gray-900 dark:text-white">₹0</span>
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800 pt-6 mb-6 flex justify-between items-center text-2xl font-extrabold">
               <span>Total</span>
               <span className="text-indigo-500">₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 bg-gray-50 dark:bg-gray-900 py-3 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                <span>SSL Encrypted Secure Checkout</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CheckoutPage;
