import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiLock, FiChevronLeft, FiCreditCard, FiCheckCircle } from 'react-icons/fi';

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const tax = total * 0.08;
  const shipping = total > 50 ? 0 : 5.99;
  const grandTotal = total + tax + shipping;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePay = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.address || !formData.city || !formData.zip) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setIsProcessing(true);
    
    // Simulate API call and Stripe Processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clear();
      toast.success("Payment successful! Order placed.");
    }, 2000);
  };

  if (orderComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <FiCheckCircle size={80} className="text-emerald-500 mb-6" />
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Thank you for your order!</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
          Your payment has been successfully processed. We've sent a confirmation email with your order details.
        </p>
        <div className="flex gap-4">
          <Link to="/profile?tab=orders" className="bg-gray-900 border border-gray-900 dark:bg-white dark:border-white text-white dark:text-gray-900 font-bold py-3 px-6 rounded-lg shadow-sm hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
            View My Orders
          </Link>
          <Link to="/products" className="bg-white border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-gray-900 dark:text-white font-bold py-3 px-6 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold dark:text-white mb-4">Your cart is empty</h2>
        <button onClick={() => navigate('/products')} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-6 rounded-lg">
          Go to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <Link to="/cart" className="inline-flex items-center text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
        <FiChevronLeft size={16} className="mr-1" /> Return to Cart
      </Link>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Checkout Form */}
        <div className="flex-1">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">Shipping Information</h2>
          <form onSubmit={handlePay} className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">First Name</label>
                <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Last Name</label>
                <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Street Address</label>
              <input required type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">City</label>
                <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">ZIP / Postal</label>
                <input required type="text" name="zip" value={formData.zip} onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none transition-all" />
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FiLock className="text-emerald-500" /> Secure Payment
              </h3>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6 border border-gray-200 dark:border-gray-600 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Powered by Stripe</div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Card Information</label>
                  <div className="flex items-center w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-3 opacity-70 cursor-not-allowed">
                    <FiCreditCard className="text-gray-400 mr-3" size={20} />
                    <span className="text-gray-500 dark:text-gray-400">•••• •••• •••• •••• (Demo Mode)</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
                  This is a demonstration. Clicking "Pay Order" will mock a successful transaction without charging any real money.
                </p>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isProcessing}
              className={`mt-8 w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-white dark:text-gray-900 font-bold py-4 px-6 rounded-xl shadow-lg transition-all ${isProcessing ? 'opacity-70 cursor-not-allowed' : 'transform hover:-translate-y-1'}`}
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white dark:border-gray-900"></div>
                  Processing...
                </span>
              ) : (
                `Pay $${grandTotal.toFixed(2)}`
              )}
            </button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-1/3">
          <div className="bg-gray-50 dark:bg-gray-800/80 rounded-3xl p-6 md:p-8 sticky top-24 border border-gray-100 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative w-16 h-16 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center flex-shrink-0">
                    <img src={item.image} alt={item.title} className="max-h-[40px] mix-blend-multiply dark:mix-blend-normal object-contain" />
                    <span className="absolute -top-2 -right-2 bg-gray-900 dark:bg-gray-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center leading-none">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">{item.title}</h4>
                    <span className="text-sm text-gray-500 dark:text-gray-400">${item.price.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-200 dark:border-gray-700 space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-between items-end">
              <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
              <span className="text-3xl font-extrabold text-gray-900 dark:text-white">${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
