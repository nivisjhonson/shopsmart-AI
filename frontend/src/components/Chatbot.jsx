import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(() => sessionStorage.getItem('chatOpen') === 'true');
  const [messages, setMessages] = useState([
    { text: "Hi there! I'm ShopSmart AI. How can I assist you with your shopping today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();
  const { addToCart } = useShop();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    sessionStorage.setItem('chatOpen', isOpen ? 'true' : 'false');
  }, [isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages((prev) => [...prev, { text: userMessage, isBot: false }]);
    setIsLoading(true);

    try {
      const { data } = await axios.post('/api/chat', { message: userMessage });
      // data expected: { reply: string, actions: [ ... ] }
      const replyText = data.reply || data;
      const actions = data.actions || [];

      setMessages((prev) => [...prev, { text: replyText, isBot: true }]);

      // Execute any returned actions
      for (const action of actions) {
        if (action.type === 'navigate' && action.to) {
          // keep the chat open when navigating
          setIsOpen(true);
          navigate(action.to);
        }
        if (action.type === 'openProduct' && action.productId) {
          setIsOpen(true);
          navigate(`/product/${action.productId}`);
        }
        if (action.type === 'addToCart' && action.productId) {
          // qty fallback to 1
          const qty = action.qty || 1;
          try {
            const resp = await axios.get(`/api/products/${action.productId}`);
            const product = resp.data;
            // Ensure product object uses _id field as ShopContext expects
            const productObj = { ...product, _id: product._id || product.id };
            addToCart(productObj, qty);
          } catch (err) {
            // If fetching product fails, still try minimal add with id only
            addToCart({ _id: action.productId }, qty);
          }
        }
        if (action.type === 'showCapabilities') {
          const caps = "Capabilities:\n- Open product details: 'Open product 4'\n- Add to cart: 'Add product 4 to cart'\n- Navigate to pages: 'Go to /checkout'\n- Ask general help: 'help' or 'what can you do'";
          setMessages((prev) => [...prev, { text: caps, isBot: true }]);
        }
      }
    } catch (error) {
      setMessages((prev) => [...prev, { text: "Sorry, I'm having trouble connecting right now.", isBot: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 p-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all z-50 flex items-center justify-center group"
          >
            <MessageSquare className="h-6 w-6 group-hover:scale-110 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#1a1a1f] border border-gray-200 dark:border-gray-800 shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{ height: '500px', maxHeight: '80vh' }}
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5" />
                <h3 className="font-semibold text-lg">ShopSmart AI</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full text-white/90 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#0f0f13]">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm ${msg.isBot ? 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-none' : 'bg-indigo-500 text-white rounded-tr-none'}`}>
                    <p style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none px-4 py-2 shadow-sm flex items-center space-x-2">
                     <Loader2 className="h-4 w-4 animate-spin text-indigo-500" />
                     <span className="text-sm text-gray-500">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input form */}
            <div className="p-4 bg-white dark:bg-[#1a1a1f] border-t border-gray-100 dark:border-gray-800">
              <form onSubmit={handleSend} className="flex relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask for product advice..."
                  className="flex-1 bg-gray-100 dark:bg-gray-800/50 border border-transparent dark:border-gray-700 rounded-full py-2 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-1 top-1 p-1.5 bg-indigo-500 text-white rounded-full disabled:opacity-50 hover:bg-indigo-600 transition-colors"
                >
                  <Send className="h-4 w-4 -ml-0.5 mt-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
